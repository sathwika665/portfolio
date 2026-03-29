import React from 'react';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, description, tech, github, live }) => {
    return (
        <li className="mb-12">
            <div className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg"></div>
                <div className="z-10 sm:col-span-6">
                    <h3 className="font-medium leading-tight text-slate-200">
                        <div>
                            <a className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300  group/link text-base" href={live || github} target="_blank" rel="noreferrer noopener" aria-label={`${title} (opens in a new tab)`}>
                                <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 md:-inset-y-6 lg:block"></span>
                                <span>
                                    {title}
                                    <span className="inline-block">
                                        <ExternalLink size={16} className="ml-1 inline-block transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none" />
                                    </span>
                                </span>
                            </a>
                        </div>
                    </h3>
                    <p className="mt-2 text-sm leading-normal">
                        {description}
                    </p>
                    <ul className="mt-4 flex flex-wrap" aria-label="Technologies used">
                        {tech.map((item, index) => (
                            <li key={index} className="mr-1.5 mt-2">
                                <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
                                    {item}
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </li>
    );
};

export default ProjectCard;
