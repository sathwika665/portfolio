import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
    {
        title: "AI Recruitment System",
        type: "AI / Full Stack",
        description: "Advanced ATS Score Calculator and AI Interview Bot with LLM integration.",
        tech: ["MERN", "Python", "AI APIs"],
        github: "https://github.com/sathwika665"
    },
    {
        title: "College Bus Tracker",
        type: "Real-time Systems",
        description: "Map-based tracking solution with real-time coordinate simulation.",
        tech: ["React", "Google Maps", "Node"],
        github: "https://github.com/sathwika665"
    },
    {
        title: "GST Invoice Automation",
        type: "Automation / OCR",
        description: "Automated tax calculation and OCR extraction for Kirana stores.",
        tech: ["Flask", "Tesseract", "React"],
        github: "https://github.com/sathwika665"
    }
];

const Projects = () => {
    return (
        <RevealSection id="projects" className="py-12" ariaLabel="Projects">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Builds <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((proj, i) => (
                    <GlassCard key={i} className="flex flex-col h-full border-teal-500/10 hover:border-teal-500/30">
                        <div className="mb-4">
                            <span className="text-[10px] font-bold uppercase tracking-widest text-teal-400">
                                {proj.type}
                            </span>
                            <h3 className="text-xl font-bold text-white mt-1">{proj.title}</h3>
                        </div>
                        <p className="text-sm text-slate-400 flex-1 leading-relaxed">
                            {proj.description}
                        </p>
                        <div className="mt-6 flex items-center justify-between">
                            <div className="flex gap-2">
                                {proj.tech.slice(0, 2).map((t, ti) => (
                                    <span key={ti} className="text-[10px] bg-white/5 px-2 py-1 rounded border border-white/5 uppercase">
                                        {t}
                                    </span>
                                ))}
                            </div>
                            <a href={proj.github} target="_blank" className="p-2 rounded-full bg-white/5 hover:bg-teal-500 hover:text-white transition-all">
                                <Github size={18} />
                            </a>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </RevealSection>
    );
};

export default Projects;
