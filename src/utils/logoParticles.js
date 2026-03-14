/**
 * logoParticles.js
 * GPU-accelerated dust & spark particle system using
 * THREE.Points + custom GLSL ShaderMaterial.
 * Particles fade naturally; no external lib needed.
 */
import * as THREE from 'three'

const VERT = /* glsl */`
  attribute float aAlpha;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (380.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`
const FRAG = /* glsl */`
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float glow = 1.0 - smoothstep(0.0, 0.5, d);
    gl_FragColor = vec4(1.0, 0.97, 0.92, glow * vAlpha);
  }
`

const MAX = 2000

export class LogoParticles {
    constructor(scene) {
        this._pos = new Float32Array(MAX * 3)
        this._alpha = new Float32Array(MAX)
        this._size = new Float32Array(MAX)
        this._vel = new Float32Array(MAX * 3)  // cpu physics
        this._decay = new Float32Array(MAX)
        this._active = 0

        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.BufferAttribute(this._pos, 3).setUsage(THREE.DynamicDrawUsage))
        geo.setAttribute('aAlpha', new THREE.BufferAttribute(this._alpha, 1).setUsage(THREE.DynamicDrawUsage))
        geo.setAttribute('aSize', new THREE.BufferAttribute(this._size, 1).setUsage(THREE.DynamicDrawUsage))

        this._geo = geo
        this._mat = new THREE.ShaderMaterial({
            vertexShader: VERT, fragmentShader: FRAG,
            transparent: true, depthWrite: false,
            blending: THREE.AdditiveBlending,
        })
        this.points = new THREE.Points(geo, this._mat)
        scene.add(this.points)
    }

    /** Burst N particles from world-space origin cx,cy,cz */
    burst(cx, cy, cz, count = 120) {
        const n = Math.min(count, MAX)
        for (let i = 0; i < n; i++) {
            const angle = Math.random() * Math.PI * 2
            const el = (Math.random() - 0.5) * Math.PI
            const spd = 0.8 + Math.random() * 4.5
            const base = i * 3
            this._pos[base] = cx + (Math.random() - 0.5) * 0.4
            this._pos[base + 1] = cy + (Math.random() - 0.5) * 0.2
            this._pos[base + 2] = cz
            this._vel[base] = Math.cos(el) * Math.cos(angle) * spd
            this._vel[base + 1] = Math.cos(el) * Math.sin(angle) * spd + 0.5
            this._vel[base + 2] = Math.sin(el) * spd * 0.5
            this._alpha[i] = 0.9 + Math.random() * 0.1
            this._size[i] = 1.5 + Math.random() * 3.5
            this._decay[i] = 0.01 + Math.random() * 0.025
        }
        this._active = n
        this._geo.attributes.position.needsUpdate = true
        this._geo.attributes.aAlpha.needsUpdate = true
        this._geo.attributes.aSize.needsUpdate = true
        this._geo.setDrawRange(0, n)
    }

    /** Called every frame from rAF loop */
    tick(dt) {
        if (this._active === 0) return
        let alive = false
        for (let i = 0; i < this._active; i++) {
            if (this._alpha[i] <= 0) continue
            const b = i * 3
            // gravity
            this._vel[b + 1] -= 2.5 * dt
            // drag
            this._vel[b] *= 0.98
            this._vel[b + 1] *= 0.98
            this._vel[b + 2] *= 0.98
            // integrate
            this._pos[b] += this._vel[b] * dt
            this._pos[b + 1] += this._vel[b + 1] * dt
            this._pos[b + 2] += this._vel[b + 2] * dt
            // fade
            this._alpha[i] -= this._decay[i]
            if (this._alpha[i] < 0) this._alpha[i] = 0
            else alive = true
        }
        this._geo.attributes.position.needsUpdate = true
        this._geo.attributes.aAlpha.needsUpdate = true
        if (!alive) this._active = 0
    }

    dispose() {
        this._geo.dispose()
        this._mat.dispose()
    }
}
