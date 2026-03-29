import React from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section id="hero" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <h1 className="lg:hidden text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl mb-2">
                    Sathwika Kandi
                </h1>
                <h2 className="lg:hidden text-lg font-medium tracking-tight text-slate-200 sm:text-xl mb-6">
                    Frontend Developer | Problem Solver | Future AI Engineer
                </h2>

                <div className="flex flex-wrap gap-4 mt-8">
                    <Button variant="solid" onClick={() => document.getElementById('projects')?.scrollIntoView()}>
                        View Projects <ArrowRight size={16} className="ml-2" />
                    </Button>
                    <Button variant="outline" onClick={() => {
                        const link = document.createElement('a');
                        link.href = '/resume.pdf';
                        link.download = 'Sathwika_Kandi_Resume.pdf';
                        link.click();
                    }}>
                        Download Resume <Download size={16} className="ml-2" />
                    </Button>
                    <Button variant="primary" onClick={() => window.location.href = 'mailto:sathwikakandi111@gmail.com'}>
                        Contact Me
                    </Button>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
