import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import { Mail, ArrowUpRight, Github } from 'lucide-react';

const Contact = () => {
    return (
        <RevealSection id="contact" className="py-24 text-center" ariaLabel="Contact">
            <GlassCard className="max-w-3xl mx-auto py-16 bg-gradient-to-b from-teal-500/10 to-transparent border-teal-500/20">
                <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
                    Ready to <span className="text-gradient">Collab?</span>
                </h2>
                <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                    I'm currently seeking high-impact internship opportunities and am always <span className="text-primary-light font-bold">open to learn new things</span> to push the boundaries of AI and Web.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                    <Button variant="solid" onClick={() => window.location.href = 'mailto:sathwikakandi111@gmail.com'} className="h-16 px-10 text-lg rounded-full shadow-[0_0_20px_rgba(20,184,166,0.3)]">
                        Send me an Email <Mail size={20} className="ml-2" />
                    </Button>
                    <a
                        href="https://linkedin.com/in/sathwika-kandi-a91979286/"
                        target="_blank"
                        className="flex items-center gap-2 h-16 px-10 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
                    >
                        LinkedIn <ArrowUpRight size={20} />
                    </a>
                    <a
                        href="https://github.com/sathwika665"
                        target="_blank"
                        className="flex items-center gap-2 h-16 px-10 rounded-full border border-white/10 text-white font-bold hover:bg-white/5 transition-all"
                    >
                        GitHub <Github size={20} />
                    </a>
                </div>
            </GlassCard>
        </RevealSection>
    );
};

export default Contact;
