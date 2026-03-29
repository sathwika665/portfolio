import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Trophy, Award, Users, Mic } from 'lucide-react';

const achievements = [
    {
        title: "AI Hackathon",
        desc: "Active Participant",
        icon: <Trophy className="text-primary-light" />,
        color: "group-hover:text-primary-light"
    },
    {
        title: "Class Rep",
        desc: "Leadership Role",
        icon: <Users className="text-accent-cyan" />,
        color: "group-hover:text-accent-cyan"
    },
    {
        title: "Full Stack",
        desc: "Real-world Projects",
        icon: <Award className="text-accent-purple" />,
        color: "group-hover:text-accent-purple"
    },
    {
        title: "Public Speaking",
        desc: "Advanced Skill",
        icon: <Mic className="text-accent-pink" />,
        color: "group-hover:text-accent-pink"
    }
];

const Achievements = () => {
    return (
        <RevealSection id="achievements" className="py-12" ariaLabel="Achievements">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Impact <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {achievements.map((item, i) => (
                    <GlassCard key={i} className="group text-center flex flex-col items-center">
                        <div className={`p-4 rounded-2xl bg-white/5 mb-4 transition-all duration-300 ${item.color} group-hover:scale-110`}>
                            {item.icon}
                        </div>
                        <h3 className="font-bold text-white">{item.title}</h3>
                        <p className="text-xs text-slate-500 uppercase tracking-widest mt-1 font-bold">{item.desc}</p>
                    </GlassCard>
                ))}
            </div>
        </RevealSection>
    );
};

export default Achievements;
