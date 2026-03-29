import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';

const experiences = [
    {
        role: "Full Stack Developer Intern",
        company: "SAPMENC",
        period: "Current",
        details: [
            "Developing full-stack web applications using MERN stack",
            "Building responsive frontend interfaces using React",
            "Designing backend APIs and handling database operations",
            "Collaborating in agile workflows to meet real-world client requirements"
        ],
        color: "from-rose-500/10 to-transparent"
    },
    {
        role: "Web Development Intern",
        company: "CareerCrush",
        period: "Completed",
        details: [
            "Built responsive UI components using HTML, CSS, JS",
            "Improved problem-solving and debugging skills across frontend projects",
            "Gained practical experience in real-world web development workflows",
            "Strengthened fundamentals in modern JavaScript and React"
        ],
        color: "from-violet-500/10 to-transparent"
    },
    {
        role: "Core Developer / Technical Member",
        company: "AAC – College Coding Club",
        period: "Active Member",
        details: [
            "Contributed to full-stack development projects within the club",
            "Built Skillsphere, a web platform for skill development (React, Node, MongoDB)",
            "Collaborated with cross-functional student teams and led system design planning",
            "Strengthened leadership and mentoring abilities through technical discussions"
        ],
        color: "from-cyan-500/10 to-transparent"
    }
];

const Experience = () => {
    return (
        <RevealSection id="experience" className="py-12" ariaLabel="Experience">
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-3">
                Journey <div className="h-px flex-1 bg-white/10" />
            </h2>
            <div className="grid gap-6">
                {experiences.map((exp, i) => (
                    <GlassCard key={i} className={`flex flex-col gap-4 bg-gradient-to-r ${exp.color}`}>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                            <div>
                                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-light mb-1 block">
                                    {exp.period}
                                </span>
                                <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                <p className="text-slate-400 text-sm">{exp.company}</p>
                            </div>
                        </div>
                        <ul className="grid gap-2 text-slate-400 text-sm list-disc pl-5">
                            {exp.details.map((point, index) => (
                                <li key={index}>{point}</li>
                            ))}
                        </ul>
                    </GlassCard>
                ))}
            </div>
        </RevealSection>
    );
};

export default Experience;
