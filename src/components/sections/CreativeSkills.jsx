import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Code2, Brain, Database, Cpu, Layout, MessageSquareMore } from 'lucide-react';

const skillCategories = [
    {
        name: "Frontend",
        icon: <Code2 className="text-primary-light" />,
        skills: ["React", "HTML5/CSS3", "Tailwind", "JavaScript"],
        grid: "md:col-span-2"
    },
    {
        name: "Back & DB",
        icon: <Database className="text-accent-purple" />,
        skills: ["Node.js", "Express", "Flask", "MongoDB", "SQL"],
        grid: "md:col-span-1"
    },
    {
        name: "AI & Innovation",
        icon: <Cpu className="text-accent-cyan" />,
        skills: ["OCR (Tesseract)", "Gemini/OpenAI APIs", "Prompt Engineering"],
        grid: "md:col-span-1"
    },
    {
        name: "Languages",
        icon: <Brain className="text-accent-pink" />,
        skills: ["Python", "C++", "C", "DSA"],
        grid: "md:col-span-1"
    },
    {
        name: "Design & Tools",
        icon: <Layout className="text-orange-400" />,
        skills: ["Figma", "Git/GitHub", "Agile", "Linux"],
        grid: "md:col-span-1"
    }
];

const CreativeSkills = () => {
    return (
        <RevealSection id="skills" className="py-24" ariaLabel="Skills & Expertise">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Expertise <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
                {skillCategories.map((cat, i) => (
                    <GlassCard key={i} className={cat.grid}>
                        <div className="flex items-center gap-3 mb-4">
                            {cat.icon}
                            <h3 className="text-lg font-bold text-white">{cat.name}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((skill, si) => (
                                <span key={si} className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full text-slate-400 font-medium">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </GlassCard>
                ))}
            </div>
        </RevealSection>
    );
};

export default CreativeSkills;
