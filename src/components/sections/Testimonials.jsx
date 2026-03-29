import React from 'react';
import { RevealSection } from '../layout/RevealSection';
import GlassCard from '../ui/GlassCard';
import { Quote, Star } from 'lucide-react';

const testimonials = [
    {
        quote: "Sathwika consistently delivered high-quality full-stack features, demonstrating a rare ability to translate complex requirements into scalable, production-ready solutions. Her problem-solving depth made her an invaluable asset to our team.",
        author: "Keyur",
        title: "Founder & CEO",
        company: "SAPMENC",
        color: "text-violet-400",
        border: "border-violet-500/20"
    },
    {
        quote: "Exceptional curiosity and dedication defined Sathwika's time with us. She mastered frontend challenges with ease, producing clean, responsive UI components that significantly accelerated our project timelines. A standout talent.",
        author: "Siddharth Kumar Padhi",
        title: "Founder & CEO",
        company: "CareerCrush Labs",
        color: "text-rose-400",
        border: "border-rose-500/20"
    }
];

const Testimonials = () => {
    return (
        <RevealSection id="testimonials" className="py-24" ariaLabel="Testimonials">
            <h2 className="text-3xl font-bold mb-16 flex items-center gap-3">
                Voices <div className="h-px flex-1 bg-white/10" />
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((t, i) => (
                    <GlassCard
                        key={i}
                        className={`relative group p-10 flex flex-col justify-between h-full border-t-2 ${t.border}`}
                    >
                        <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Quote size={60} />
                        </div>

                        <div className="relative z-10">
                            <div className="flex gap-1 mb-6">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={14} className={`${t.color} fill-current`} />
                                ))}
                            </div>

                            <p className="text-xl font-medium text-slate-200 leading-relaxed italic mb-10">
                                "{t.quote}"
                            </p>
                        </div>

                        <div className="flex items-center gap-4 mt-auto">
                            <div className={`h-10 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent`} />
                            <div>
                                <h4 className="text-lg font-bold text-white">{t.author || t.company}</h4>
                                {t.title && <p className="text-xs text-slate-400 font-bold mb-1">{t.title}</p>}
                                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{t.author ? t.company : t.author}</p>
                            </div>
                        </div>
                    </GlassCard>
                ))}
            </div>

            <div className="mt-12 text-center">
                <p className="text-sm text-slate-500 font-medium">
                    Trusted by industry professionals and technical mentors.
                </p>
            </div>
        </RevealSection>
    );
};

export default Testimonials;
