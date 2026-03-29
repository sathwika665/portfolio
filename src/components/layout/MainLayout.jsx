import React from 'react';
import Spotlight from './Spotlight';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';

const MainLayout = ({ children }) => {
    return (
        <div className="relative bg-[#0f172a] leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">
            <Spotlight />
            <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
                <div className="lg:flex lg:justify-between lg:gap-4">
                    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
                        <div>
                            <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                                <a href="/">Sathwika Kandi</a>
                            </h1>
                            <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                                Frontend Developer | Problem Solver | Future AI Engineer
                            </h2>
                            <p className="mt-4 max-w-xs leading-normal">
                                I build scalable web apps & AI-powered solutions that solve real problems.
                            </p>
                            <nav className="nav hidden lg:block" aria-label="In-page jump links">
                                <ul className="mt-16 w-max">
                                    <li>
                                        <a className="group flex items-center py-3 active" href="#about">
                                            <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                                            <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">About</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="group flex items-center py-3" href="#experience">
                                            <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                                            <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">Experience</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="group flex items-center py-3" href="#projects">
                                            <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                                            <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">Projects</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="group flex items-center py-3" href="#skills">
                                            <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                                            <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">Skills</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a className="group flex items-center py-3" href="#achievements">
                                            <span className="nav-indicator mr-4 h-px w-8 bg-slate-600 transition-all group-hover:w-16 group-hover:bg-slate-200 group-focus-visible:w-16 group-focus-visible:bg-slate-200 motion-reduce:transition-none"></span>
                                            <span className="nav-text text-xs font-bold uppercase tracking-widest text-slate-500 group-hover:text-slate-200 group-focus-visible:text-slate-200">Achievements</span>
                                        </a>
                                    </li>
                                </ul>
                            </nav>
                        </div>
                        <ul className="ml-1 mt-8 flex items-center" aria-label="Social media">
                            <li className="mr-5 text-xs shrink-0">
                                <a className="block hover:text-slate-200" href="https://github.com/sathwika665" target="_blank" rel="noreferrer noopener" aria-label="GitHub (opens in a new tab)">
                                    <Github size={24} />
                                </a>
                            </li>
                            <li className="mr-5 text-xs shrink-0">
                                <a className="block hover:text-slate-200" href="https://www.linkedin.com/in/sathwika-kandi-a91979286/" target="_blank" rel="noreferrer noopener" aria-label="LinkedIn (opens in a new tab)">
                                    <Linkedin size={24} />
                                </a>
                            </li>
                            <li className="mr-5 text-xs shrink-0">
                                <a className="block hover:text-slate-200" href="mailto:sathwikakandi111@gmail.com" aria-label="Email">
                                    <Mail size={24} />
                                </a>
                            </li>
                            <li className="mr-5 text-xs shrink-0">
                                <a className="block hover:text-slate-200" href="/resume.pdf" download="Sathwika_Kandi_Resume.pdf" target="_blank" rel="noreferrer noopener" aria-label="Resume (opens in a new tab)">
                                    <FileText size={24} />
                                </a>
                            </li>
                        </ul>
                    </header>
                    <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
};

export default MainLayout;
