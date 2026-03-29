import React from 'react';
import MeshBackground from './MeshBackground';
import { Github, Linkedin, Mail, FileText, Menu } from 'lucide-react';

const LandingLayout = ({ children }) => {
    return (
        <div className="relative min-h-screen bg-[#020617] text-slate-300 selection:bg-teal-500/30 selection:text-teal-200">
            <MeshBackground />

            {/* Floating Navbar */}
            <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl rounded-full border border-white/10 bg-black/20 px-6 py-3 backdrop-blur-xl flex items-center justify-between">
                <a href="#hero" className="text-xl font-bold text-white tracking-tighter">SK.</a>
                <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest">
                    <a href="#about" className="hover:text-white transition-colors">About</a>
                    <a href="#experience" className="hover:text-white transition-colors">Experience</a>
                    <a href="#projects" className="hover:text-white transition-colors">Projects</a>
                    <a href="#skills" className="hover:text-white transition-colors text-primary-light">Skills</a>
                </div>
                <div className="flex items-center gap-4 text-slate-400">
                    <a href="https://github.com/sathwika665" target="_blank" className="hover:text-white transition-colors" aria-label="GitHub"><Github size={18} /></a>
                    <a href="https://www.linkedin.com/in/sathwika-kandi-a91979286/" target="_blank" className="hover:text-white transition-colors" aria-label="LinkedIn"><Linkedin size={18} /></a>
                    <a href="mailto:sathwikakandi111@gmail.com" className="hover:text-white transition-colors" aria-label="Email"><Mail size={18} /></a>
                </div>
            </nav>

            <div className="mx-auto max-w-5xl px-6 pt-24">
                {children}
            </div>
        </div>
    );
};

export default LandingLayout;
