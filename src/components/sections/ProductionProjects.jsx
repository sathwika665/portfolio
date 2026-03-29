import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Github, ExternalLink, MapPin, ShieldCheck, Zap, Layers } from 'lucide-react';

const productionProjects = [
    {
        title: "Real-time College Bus Tracker",
        type: "Fullstack (MERN) · Simulation",
        problem: "Students struggled to know exact arrival times, leading to long waits and uncertainty.",
        solution: "A centralized system simulating GPS coordinates for multiple routes with dynamic map updates.",
        features: ["Live map integration", "Dynamic coordinate updates", "Backend GPS simulation", "Multi-route handling"],
        tech: ["React.js", "Node.js/Express", "MongoDB", "Custom Simulation Engine", "Leaflet/Maps API"],
        impact: "Simulated real-time tracking without physical hardware; demonstrates fullstack integration.",
        github: "https://github.com/sathwika665"
    },
    {
        title: "GST Invoice Automation",
        type: "Automation · AI/OCR",
        problem: "Manual tax calculation and invoice entry for Kirana stores was slow and error-prone.",
        solution: "Automated OCR extraction and tax calculation system using Flask and LLMs.",
        features: ["OCR Data Extraction", "Automatic GST Calculation", "CSV Report Generation", "Image Upload/Process"],
        tech: ["Flask", "React", "Tesseract/OCR", "Gemini API", "Python"],
        impact: "Streamlined financial reporting for small businesses with 90%+ extraction accuracy.",
        github: "https://github.com/sathwika665"
    }
];

const ProductionProjects = () => {
    return (
        <RevealSection id="projects" className="py-24" ariaLabel="Production Level Projects">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Production Builds <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-12">
                {productionProjects.map((proj, i) => (
                    <GlassCard key={i} className="group relative">
                        <div className="grid lg:grid-cols-12 gap-8">
                            <div className="lg:col-span-12">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-primary-light">
                                            {proj.type}
                                        </span>
                                        <h3 className="text-3xl font-bold text-white mt-2">{proj.title}</h3>
                                    </div>
                                    <a href={proj.github} target="_blank" className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-primary-light hover:border-primary-light hover:text-slate-950 text-white transition-all text-sm font-bold">
                                        View on GitHub <Github size={18} />
                                    </a>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8 mb-8">
                                    <div className="space-y-4">
                                        <div className="flex gap-4">
                                            <div className="mt-1 p-2 rounded-lg bg-red-500/10 text-red-400 shrink-0 h-fit">
                                                <Zap size={18} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Problem</h4>
                                                <p className="text-slate-400 text-sm leading-relaxed">{proj.problem}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="mt-1 p-2 rounded-lg bg-primary-light/10 text-primary-light shrink-0 h-fit">
                                                <ShieldCheck size={18} />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-1">Solution</h4>
                                                <p className="text-slate-400 text-sm leading-relaxed">{proj.solution}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                                        <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                                            <Layers size={16} /> Key Features
                                        </h4>
                                        <ul className="grid grid-cols-1 gap-2">
                                            {proj.features.map((f, index) => (
                                                <li key={index} className="flex items-center gap-2 text-slate-400 text-sm">
                                                    <div className="w-1 h-1 rounded-full bg-primary-light" /> {f}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-white/10">
                                    <div className="flex flex-wrap gap-2">
                                        {proj.tech.map((t, index) => (
                                            <span key={index} className="text-[10px] bg-white/5 px-3 py-1.5 rounded-full border border-white/10 text-slate-300 font-bold uppercase tracking-wider">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                    <p className="text-xs italic text-primary-light/80 font-medium">
                                        ✨ {proj.impact}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>
        </RevealSection>
    );
};

export default ProductionProjects;
