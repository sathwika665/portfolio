import React from 'react';
import { RevealSection } from '../layout/RevealSection';

const skillCategories = [
    {
        name: "Frontend",
        skills: ["React", "HTML5", "CSS3", "Tailwind CSS", "JavaScript (ES6+)"]
    },
    {
        name: "Programming",
        skills: ["Python", "C", "Data Structures", "Algorithms"]
    },
    {
        name: "Backend & DB",
        skills: ["Node.js", "Express", "Flask", "MongoDB", "MySQL"]
    },
    {
        name: "AI/ML",
        skills: ["Machine Learning Basics", "API Integration", "OCR", "AI-Powered Systems"]
    }
];

const Skills = () => {
    return (
        <RevealSection id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" ariaLabel="Skills">
            <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Skills</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
                {skillCategories.map((category, index) => (
                    <div key={index} className="space-y-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">{category.name}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {category.skills.map((skill, sIndex) => (
                                <li key={sIndex} className="rounded bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300 transition-colors hover:bg-teal-400/20">
                                    {skill}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </RevealSection>
    );
};

export default Skills;
