import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, ...props }) => {
    return (
        <div
            className={twMerge(
                'group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:border-white/20 hover:bg-white/10',
                className
            )}
            {...props}
        >
            <div className="absolute -inset-y-24 -inset-x-24 z-0 bg-gradient-to-br from-violet-500/10 via-transparent to-rose-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;
