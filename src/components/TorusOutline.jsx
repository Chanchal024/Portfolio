export const TorusOutline = ({
    size = 'w-32 h-32',
    speed = 'animate-orbit',
    slowSpeed = 'animate-orbit-slow',
    opacity = 'opacity-20',
    className = ''
}) => (
    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center ${size} ${opacity} transition-all duration-700 ease-out ${className}`}>
        <div className={`absolute w-full h-full border-[0.5px] border-white/50 rounded-full transition-all duration-700 ${speed}`} style={{ transformStyle: 'preserve-3d' }} />
        <div className={`absolute w-[80%] h-[80%] border-[0.5px] border-white/30 rounded-full transition-all duration-700 ${slowSpeed}`} style={{ transformStyle: 'preserve-3d' }} />
    </div>
)
