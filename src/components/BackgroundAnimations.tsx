const BackgroundAnimations = () => {
    return (
        <div className="fixed inset-0 -z-50 overflow-hidden pointer-events-none">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-secondary-50"></div>

            {/* Floating Particles */}
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-gradient-to-r from-primary-300/30 to-secondary-300/30"
                    style={{
                        width: Math.random() * 100 + 50 + 'px',
                        height: Math.random() * 100 + 50 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite ${Math.random() * 5}s`,
                        filter: 'blur(40px)',
                    }}
                />
            ))}

            {/* Animated Grid */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(to right, #6366f1 1px, transparent 1px),
                           linear-gradient(to bottom, #6366f1 1px, transparent 1px)`,
                    backgroundSize: '50px 50px',
                    animation: 'rotateSlow 100s linear infinite',
                }}></div>
            </div>

            {/* Light Rays */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-96">
                {[...Array(12)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute top-1/2 left-1/2 w-1 h-96 bg-gradient-to-t from-transparent via-primary-300/20 to-transparent"
                        style={{
                            transform: `rotate(${i * 30}deg) translateY(-50%)`,
                            animation: `pulseGlow ${Math.random() * 3 + 2}s ease-in-out infinite ${i * 0.2}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default BackgroundAnimations;