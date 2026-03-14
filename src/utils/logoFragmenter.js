/**
 * logoFragmenter.js
 * Voronoi-cell geometry shattering — splits any BufferGeometry
 * into N independent shard geometries for physics simulation.
 */
import * as THREE from 'three'

/**
 * Fragment a BufferGeometry into N Voronoi cells.
 * @param {THREE.BufferGeometry} geometry  — source (will be toNonIndexed'd)
 * @param {number} numShards
 * @returns {{ geo: THREE.BufferGeometry, center: THREE.Vector3 }[]}
 */
export function fragmentGeometry(geometry, numShards) {
    const src = geometry.toNonIndexed()
    src.computeBoundingBox()
    const bb = src.boundingBox

    // Random seed points inside bounding box
    const seeds = Array.from({ length: numShards }, () => new THREE.Vector2(
        bb.min.x + Math.random() * (bb.max.x - bb.min.x),
        bb.min.y + Math.random() * (bb.max.y - bb.min.y),
    ))

    const pos = src.attributes.position
    const nrm = src.attributes.normal
    const triCount = pos.count / 3

    const buckets = seeds.map(() => ({ px: [], nx: [], cx: 0, cy: 0, cz: 0, n: 0 }))

    for (let t = 0; t < triCount; t++) {
        const i0 = t * 3
        const cx = (pos.getX(i0) + pos.getX(i0 + 1) + pos.getX(i0 + 2)) / 3
        const cy = (pos.getY(i0) + pos.getY(i0 + 1) + pos.getY(i0 + 2)) / 3

        // Nearest seed (Voronoi assignment)
        let minD = Infinity, si = 0
        for (let j = 0; j < seeds.length; j++) {
            const d = (cx - seeds[j].x) ** 2 + (cy - seeds[j].y) ** 2
            if (d < minD) { minD = d; si = j }
        }

        const bk = buckets[si]
        for (let k = 0; k < 3; k++) {
            const vi = i0 + k
            bk.px.push(pos.getX(vi), pos.getY(vi), pos.getZ(vi))
            if (nrm) bk.nx.push(nrm.getX(vi), nrm.getY(vi), nrm.getZ(vi))
        }
        bk.cx += cx; bk.cy += cy; bk.n++
    }

    return buckets.map(bk => {
        if (bk.px.length === 0) return null
        const geo = new THREE.BufferGeometry()
        geo.setAttribute('position', new THREE.Float32BufferAttribute(bk.px, 3))
        if (bk.nx.length > 0) {
            geo.setAttribute('normal', new THREE.Float32BufferAttribute(bk.nx, 3))
        } else {
            geo.computeVertexNormals()
        }
        const center = new THREE.Vector3(bk.cx / bk.n, bk.cy / bk.n, 0)
        return { geo, center }
    }).filter(Boolean)
}
