export const playPremiumClick = () => {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)()
        if (audioCtx.state === 'suspended') {
            audioCtx.resume()
        }

        const clickTime = audioCtx.currentTime

        // High frequency mechanical snap
        const osc = audioCtx.createOscillator()
        const gain = audioCtx.createGain()
        osc.type = 'square'
        osc.frequency.setValueAtTime(600, clickTime)
        osc.frequency.setTargetAtTime(100, clickTime, 0.015)

        gain.gain.setValueAtTime(0.1, clickTime)
        gain.gain.setTargetAtTime(0, clickTime, 0.01)

        osc.connect(gain)
        gain.connect(audioCtx.destination)
        osc.start()
        osc.stop(clickTime + 0.05)

        // Low frequency thud
        const osc2 = audioCtx.createOscillator()
        const gain2 = audioCtx.createGain()
        osc2.type = 'sine'
        osc2.frequency.setValueAtTime(200, clickTime)
        osc2.frequency.setTargetAtTime(50, clickTime, 0.02)

        gain2.gain.setValueAtTime(0.15, clickTime)
        gain2.gain.setTargetAtTime(0, clickTime, 0.02)

        osc2.connect(gain2)
        gain2.connect(audioCtx.destination)
        osc2.start()
        osc2.stop(clickTime + 0.05)
    } catch (e) {
        console.error("Audio play failed:", e)
    }
}
