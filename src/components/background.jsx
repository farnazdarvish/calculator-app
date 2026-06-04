import Calculate from './calculate'

export default function Background({ children }) {
    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden">

            {/* Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br 
        from-[#3b82f6] via-[#8b5cf6] to-[#ec4899]" />

            {/* Glow */}
            <div className="absolute w-[500px] h-[500px] bg-blue-400/30 rounded-full blur-3xl top-[-100px] left-[-100px]" />
            <div className="absolute w-[500px] h-[500px] bg-pink-400/30 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
            

        </div>
    );
}