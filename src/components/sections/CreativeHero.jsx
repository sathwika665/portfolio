import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, Download, Sparkles } from 'lucide-react';

const CreativeHero = () => {
    return (
        <section id="hero" className="flex min-h-[90vh] flex-col items-center justify-center text-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative"
            >
                <div className="absolute -top-20 left-1/2 -translate-x-1/2 bg-violet-500/20 px-4 py-1 rounded-full border border-violet-500/30 backdrop-blur-md flex items-center gap-2 text-xs font-bold tracking-widest text-violet-300 uppercase">
                    <Sparkles size={14} /> Open for Internships
                </div>

                <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl lg:text-8xl">
                    Hi, I'm <span className="text-gradient">Sathwika</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg text-slate-400 sm:text-xl leading-relaxed">
                    Fullstack Developer · DSA Specialist · Future AI Engineer.
                    <br className="hidden sm:block" /> I build <span className="text-white font-semibold">premium web experiences</span> powered by intelligent solutions.
                </p>

                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    <Button variant="solid" onClick={() => document.getElementById('projects')?.scrollIntoView()} className="h-14 px-8 text-lg rounded-full">
                        Explore My Work <ArrowRight size={20} className="ml-2" />
                    </Button>
                    <Button variant="outline" onClick={() => window.open('/resume.pdf', '_blank')} className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5">
                        Get My Resume <Download size={20} className="ml-2" />
                    </Button>
                    <Button variant="outline" onClick={() => window.location.href = 'mailto:sathwikakandi111@gmail.com'} className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5">
                        Contact Me
                    </Button>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 scroll-indicator"
            >
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Scroll to discover</span>
                <div className="h-12 w-[1px] bg-gradient-to-b from-violet-500 to-transparent" />
            </motion.div>
        </section>
    );
};

export default CreativeHero;
