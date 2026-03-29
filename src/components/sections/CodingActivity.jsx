import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Github, Code2, ExternalLink, Zap } from 'lucide-react';

const ActivityGraph = ({ count, label, colorClass, username, platform, secondaryColor }) => {
    // Generate a mock-but-themed pattern of squares
    const squares = Array.from({ length: 156 }).map((_, i) => {
        const weights = [0.1, 0.4, 0.2, 0.1, 0.05, 0.15];
        const rand = Math.random();
        let intensity = 0;
        if (rand < 0.6) intensity = 0;
        else if (rand < 0.8) intensity = 1;
        else if (rand < 0.9) intensity = 2;
        else intensity = 3;

        return intensity;
    });

    const intensitiyClasses = platform === 'github'
        ? ['bg-slate-800/50', 'bg-cyan-900/40', 'bg-cyan-600/60', 'bg-cyan-400']
        : ['bg-slate-800/50', 'bg-rose-900/40', 'bg-rose-600/60', 'bg-rose-500'];

    return (
        <GlassCard className="flex-1 min-w-[300px]">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${secondaryColor}`}>
                        {platform === 'github' ? <Github size={20} /> : <Code2 size={20} />}
                    </div>
                    <div>
                        <h3 className="text-white font-bold">{label}</h3>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{platform}</p>
                    </div>
                </div>
                <a
                    href={platform === 'github' ? `https://github.com/${username}` : `https://leetcode.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
                >
                    <ExternalLink size={14} />
                </a>
            </div>

            <div className="mb-4">
                <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-white tracking-tighter">{count}</span>
                    <span className="text-sm text-slate-400 font-medium">submissions in the past year</span>
                </div>
            </div>

            <div className="h-24 grid grid-cols-24 grid-rows-7 gap-1">
                {squares.map((intensity, i) => (
                    <div
                        key={i}
                        className={`rounded-[2px] ${intensitiyClasses[intensity]} transition-all hover:scale-125 cursor-help`}
                        title={`${intensity > 0 ? intensity : 'No'} contributions`}
                    />
                ))}
            </div>

            <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                <span>Feb 2025</span>
                <div className="flex items-center gap-1.5">
                    <span>Less</span>
                    <div className="flex gap-1">
                        {intensitiyClasses.map((c, i) => <div key={i} className={`h-2 w-2 rounded-[1px] ${c}`} />)}
                    </div>
                    <span>More</span>
                </div>
                <span>Feb 2026</span>
            </div>
        </GlassCard>
    );
};

const CodingActivity = () => {
    return (
        <RevealSection id="coding-activity" className="py-12" ariaLabel="Coding Activity">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Social Proof <div className="h-px flex-1 bg-white/10" />
            </h2>

            <div className="flex flex-col lg:flex-row gap-6">
                <ActivityGraph
                    platform="github"
                    username="sathwika665"
                    count={82}
                    label="GitHub Contributions"
                    secondaryColor="text-cyan-400"
                />
                <ActivityGraph
                    platform="leetcode"
                    username="sathwikakandi111"
                    count={61}
                    label="LeetCode Solved"
                    secondaryColor="text-rose-500"
                />
            </div>

            <div className="mt-6">
                <GlassCard className="bg-gradient-to-r from-violet-600/10 to-transparent flex flex-col md:flex-row justify-between items-center gap-6 py-8">
                    <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                            <Zap size={24} />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-white">trying to be consistent</h3>
                        </div>
                    </div>
                    <div className="flex gap-4">
                        <div className="text-center">
                            <p className="text-2xl font-black text-white">365+</p>
                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Days Active</p>
                        </div>
                    </div>
                </GlassCard>
            </div>
        </RevealSection>
    );
};

export default CodingActivity;
