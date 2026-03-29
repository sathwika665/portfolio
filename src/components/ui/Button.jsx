import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({ className, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'bg-primary-light/10 text-primary-light hover:bg-primary-light/20 border border-primary-light/20',
        outline: 'border border-slate-700 text-slate-300 hover:border-slate-500 hover:text-slate-100',
        solid: 'bg-primary-light text-slate-950 hover:bg-violet-400 font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)]',
    };

    return (
        <button
            className={twMerge(
                'inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-light disabled:pointer-events-none disabled:opacity-50 active:scale-95',
                variants[variant],
                className
            )}
            {...props}
        />
    );
};

export default Button;
