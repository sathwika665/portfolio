import React from 'react';

const MeshBackground = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#020617]">
            {/* Animated Mesh Gradients */}
            <div className="absolute top-[-10%] left-[-10%] h-[60%] w-[60%] rounded-full bg-rose-500/20 blur-[130px] animate-pulse" />
            <div className="absolute bottom-[-10%] right-[-10%] h-[60%] w-[60%] rounded-full bg-violet-600/20 blur-[130px] animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-[20%] right-[10%] h-[50%] w-[50%] rounded-full bg-cyan-500/10 blur-[110px] animate-pulse" style={{ animationDelay: '2s' }} />

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
};

export default MeshBackground;
