import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';

const About = () => {
    return (
        <RevealSection id="about" className="py-12" ariaLabel="About me">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                About Me <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-6 md:grid-cols-5">
                <GlassCard className="md:col-span-3">
                    <p className="text-lg leading-relaxed text-slate-300">
                        I'm a 3rd-year <span className="text-white font-bold">Computer Science Engineer</span> on a mission to build software that matters. My approach blends the logic of <span className="text-primary-light">DSA</span> with the creativity of <span className="text-accent-cyan">Fullstack Development</span>.
                    </p>
                    <p className="mt-4 text-slate-400">
                        I strive to look beyond the code to understand and design the underlying systems. Whether I'm building a real-time bus tracker or an AI recruitment tool, my focus is always on balancing technical scalability with a thoughtful user experience and a positive impact.
                    </p>
                </GlassCard>
                <GlassCard className="md:col-span-2 flex flex-col justify-center bg-gradient-to-br from-violet-500/20 to-rose-600/20">
                    <h3 className="text-sm font-bold uppercase tracking-widest text-primary-light mb-2">My Philosophy</h3>
                    <p className="text-lg font-display font-bold text-white italic">
                        "Design is not just what it looks like and feels like. Design is how it works."
                    </p>
                    <p className="mt-2 text-sm font-bold text-slate-400">— Steve Jobs</p>
                </GlassCard>
            </div>
        </RevealSection>
    );
};

export default About;
