/* eslint-disable @next/next/no-img-element */
import React from 'react';

export default function Page() {
    return (
        <div className="antialiased bg-retro-background-light text-retro-text-light min-h-screen font-serif relative overflow-hidden">
            {/* Retro Overlay Grid or Texture Effect could go here in a more advanced setup. For now, we rely on colors and fonts. */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/old-wall.png')] mix-blend-multiply z-50"></div>

            <header className="bg-retro-background-dark border-b-8 border-retro-primary text-retro-text-dark py-12 px-6 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.2)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-retro-secondary opacity-20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 mix-blend-overlay"></div>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <div className="flex-shrink-0">
                        <img
                            alt="Alceu Passos Portrait"
                            className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-retro-primary object-cover shadow-[8px_8px_0px_0px_rgba(59,47,47,0.3)] filter sepia-[0.3] contrast-125"
                            src="/fotosAlceufundopainting.jpg"
                        />
                    </div>
                    <div className="text-center md:text-left space-y-3">
                        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-retro-primary uppercase" style={{ fontFamily: 'Georgia, serif', textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
                            ALCEU PASSOS
                        </h1>
                        <div className="h-1 w-24 bg-retro-secondary mx-auto md:mx-0 rounded-full shadow-sm"></div>
                        <h2 className="text-xl md:text-2xl font-bold text-retro-text-light max-w-2xl">
                            Director of Operations & Hospitality | CX & AI Innovation Specialist
                        </h2>
                        <p className="text-retro-muted-light italic text-sm mt-2 max-w-xl font-serif">
                            &quot;Transforming the customer experience through innovation and operational excellence.&quot;
                        </p>
                    </div>
                </div>
            </header>
            <main className="max-w-6xl mx-auto py-12 px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <aside className="lg:col-span-4 space-y-8">
                        {/* Contact Section */}
                        <div className="bg-retro-card-light p-6 shadow-[4px_4px_0px_0px_rgba(59,47,47,0.1)] border-t-8 border-retro-primary relative before:absolute before:inset-0 before:border-2 before:border-dashed before:border-retro-muted-light/30 before:pointer-events-none">
                            <h3 className="text-xl font-bold text-retro-primary mb-6 flex items-center gap-2 uppercase tracking-wide">
                                <span className="material-icons text-retro-secondary">contacts</span> Contact
                            </h3>
                            <ul className="space-y-4 font-body">
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-retro-muted-light text-lg mt-1">location_on</span>
                                    <span className="text-retro-text-light font-medium">São Paulo, Brazil</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-retro-muted-light text-lg mt-1">email</span>
                                    <a className="text-retro-text-light font-medium hover:text-retro-secondary transition-colors underline decoration-dotted underline-offset-4" href="mailto:alceupassos@gmail.com">alceupassos@gmail.com</a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-retro-muted-light text-lg mt-1">phone</span>
                                    <span className="text-retro-text-light font-medium">+55 (11) 96737-7373</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-retro-muted-light text-lg mt-1">link</span>
                                    <a className="text-retro-text-light font-medium hover:text-retro-secondary transition-colors underline decoration-dotted underline-offset-4" href="https://linkedin.com/in/alceupassos" target="_blank" rel="noopener noreferrer">linkedin.com/in/alceupassos</a>
                                </li>
                            </ul>
                        </div>

                        {/* Expertise Section */}
                        <div className="bg-retro-card-light p-6 shadow-[4px_4px_0px_0px_rgba(59,47,47,0.1)] border-t-8 border-retro-primary relative before:absolute before:inset-0 before:border-2 before:border-dashed before:border-retro-muted-light/30 before:pointer-events-none">
                            <h3 className="text-xl font-bold text-retro-primary mb-6 flex items-center gap-2 uppercase tracking-wide">
                                <span className="material-icons text-retro-secondary">psychology</span> Expertise
                            </h3>
                            <div className="space-y-5 font-body">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-retro-text-light uppercase text-xs tracking-wider">Hospitality Mgmt</span>
                                    </div>
                                    <div className="w-full bg-retro-background-dark h-3 rounded-none border border-retro-primary">
                                        <div className="bg-retro-secondary h-full border-r border-retro-primary" style={{ width: '100%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-retro-text-light uppercase text-xs tracking-wider">AI & Innovation</span>
                                    </div>
                                    <div className="w-full bg-retro-background-dark h-3 rounded-none border border-retro-primary">
                                        <div className="bg-retro-secondary h-full border-r border-retro-primary" style={{ width: '90%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-retro-text-light uppercase text-xs tracking-wider">Operations Mgmt</span>
                                    </div>
                                    <div className="w-full bg-retro-background-dark h-3 rounded-none border border-retro-primary">
                                        <div className="bg-retro-secondary h-full border-r border-retro-primary" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-retro-text-light uppercase text-xs tracking-wider">Team Leadership</span>
                                    </div>
                                    <div className="w-full bg-retro-background-dark h-3 rounded-none border border-retro-primary">
                                        <div className="bg-retro-secondary h-full border-r border-retro-primary" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-bold text-retro-text-light uppercase text-xs tracking-wider">Customer Exp (CX)</span>
                                    </div>
                                    <div className="w-full bg-retro-background-dark h-3 rounded-none border border-retro-primary">
                                        <div className="bg-retro-secondary h-full border-r border-retro-primary" style={{ width: '90%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Languages Section */}
                        <div className="bg-retro-card-light p-6 shadow-[4px_4px_0px_0px_rgba(59,47,47,0.1)] border-t-8 border-retro-primary relative before:absolute before:inset-0 before:border-2 before:border-dashed before:border-retro-muted-light/30 before:pointer-events-none">
                            <h3 className="text-xl font-bold text-retro-primary mb-6 flex items-center gap-2 uppercase tracking-wide">
                                <span className="material-icons text-retro-secondary">language</span> Languages
                            </h3>
                            <ul className="space-y-3 font-body">
                                <li className="flex justify-between items-center border-b border-retro-muted-light/30 border-dashed pb-2">
                                    <span className="text-retro-text-light font-bold">Portuguese</span>
                                    <span className="text-retro-secondary font-black text-sm uppercase">Native</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-retro-muted-light/30 border-dashed pb-2">
                                    <span className="text-retro-text-light font-bold">English</span>
                                    <span className="text-retro-secondary font-black text-sm uppercase">Fluent</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-retro-muted-light/30 border-dashed pb-2">
                                    <span className="text-retro-text-light font-bold">Spanish</span>
                                    <span className="text-retro-secondary font-black text-sm uppercase">Advanced</span>
                                </li>
                            </ul>
                        </div>

                        {/* Quote Block */}
                        <div className="bg-retro-primary text-retro-card-light p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] text-center relative">
                            <div className="absolute top-2 left-2 w-2 h-2 bg-retro-secondary rounded-full"></div>
                            <div className="absolute top-2 right-2 w-2 h-2 bg-retro-secondary rounded-full"></div>
                            <div className="absolute bottom-2 left-2 w-2 h-2 bg-retro-secondary rounded-full"></div>
                            <div className="absolute bottom-2 right-2 w-2 h-2 bg-retro-secondary rounded-full"></div>
                            <span className="material-icons text-retro-secondary text-5xl mb-2 opacity-50 block mx-auto">format_quote</span>
                            <p className="font-serif italic text-lg leading-relaxed font-medium">
                                &quot;Modern hospitality resides at the intersection of the irreplaceable human touch and the silent efficiency of technology.&quot;
                            </p>
                        </div>
                    </aside>

                    <section className="lg:col-span-8 space-y-10">
                        {/* Executive Summary */}
                        <div className="bg-retro-card-light p-8 shadow-[6px_6px_0px_0px_rgba(59,47,47,0.15)] border border-retro-primary relative">
                            <div className="absolute -top-3 left-6 bg-retro-background-light px-2">
                                <h3 className="text-2xl font-black text-retro-primary uppercase tracking-widest" style={{ fontFamily: 'Georgia, serif' }}>Executive Summary</h3>
                            </div>
                            <p className="text-retro-text-light font-body leading-relaxed mb-4 mt-4 text-base font-medium">
                                Senior executive with extensive experience in the customer service and high-end services sector. Visionary in the application of Artificial Intelligence for optimizing the customer journey and operational processes. Proven track record of leadership in digital transformations and management of large operations, always focusing on value delivery and memorable experiences.
                            </p>
                            <p className="text-retro-text-light font-body leading-relaxed text-base font-medium">
                                Specialist in aligning business strategies with technological innovations while maintaining the essence of humanized service. Demonstrated ability to lead multidisciplinary teams and drive sustainable revenue growth in competitive environments.
                            </p>
                        </div>

                        {/* Professional Experience */}
                        <div className="space-y-8 pt-4">
                            <h3 className="text-2xl font-black text-retro-primary pb-3 border-b-4 border-double border-retro-primary uppercase tracking-wide flex items-center gap-3">
                                <span className="material-icons text-retro-secondary text-3xl">work</span> Professional Experience
                            </h3>

                            {/* Experience Timeline Item */}
                            <div className="relative pl-10 border-l-4 border-retro-primary pb-8 last:pb-0">
                                <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-none bg-retro-secondary border-4 border-retro-primary rotate-45"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-retro-primary uppercase">Senior Strategy & Operations Consultant</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-retro-muted-light font-bold mt-1 font-body">
                                        <span className="text-retro-secondary underline decoration-dotted underline-offset-2">angra.io</span>
                                        <span className="text-retro-primary">•</span>
                                        <span className="bg-retro-background-dark px-2 border border-retro-muted-light">2022 - Present</span>
                                    </div>
                                </div>
                                <p className="text-retro-text-light font-body mb-3 font-medium">
                                    Leadership of strategic projects focused on integrating AI solutions for the luxury hospitality sector. Development of digital transformation roadmaps for resorts and hotel chains.
                                </p>
                                <ul className="list-square list-inside text-retro-text-light text-sm space-y-2 font-body font-medium marker:text-retro-secondary">
                                    <li className="pl-1">Implementation of predictive systems for personalizing guest experiences.</li>
                                    <li className="pl-1">Optimization of operational processes reducing costs by 15%.</li>
                                </ul>
                            </div>

                            <div className="relative pl-10 border-l-4 border-retro-primary pb-8 last:pb-0">
                                <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-none bg-retro-background-dark border-4 border-retro-primary rotate-45"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-retro-primary uppercase">Director of Operations</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-retro-muted-light font-bold mt-1 font-body">
                                        <span className="text-retro-secondary underline decoration-dotted underline-offset-2">Sonora Energy</span>
                                        <span className="text-retro-primary">•</span>
                                        <span className="bg-retro-background-dark px-2 border border-retro-muted-light">2019 - 2022</span>
                                    </div>
                                </div>
                                <p className="text-retro-text-light font-body mb-3 font-medium">
                                    Full management of corporate and facilities operations, ensuring standards of excellence in internal services and employee experience.
                                </p>
                            </div>

                            <div className="relative pl-10 border-l-4 border-retro-primary pb-8 last:pb-0">
                                <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-none bg-retro-background-dark border-4 border-retro-primary rotate-45"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-retro-primary uppercase">Head of Innovation & Training</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-retro-muted-light font-bold mt-1 font-body">
                                        <span className="text-retro-secondary underline decoration-dotted underline-offset-2">Dhignity Institute</span>
                                        <span className="text-retro-primary">•</span>
                                        <span className="bg-retro-background-dark px-2 border border-retro-muted-light">2016 - 2019</span>
                                    </div>
                                </div>
                                <p className="text-retro-text-light font-body mb-3 font-medium">
                                    Development of leadership and hospitality training programs for C-level executives. Creation of proprietary customer service methodologies.
                                </p>
                            </div>

                            <div className="relative pl-10 border-l-4 border-retro-primary pb-8 last:pb-0">
                                <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-none bg-retro-background-dark border-4 border-retro-primary rotate-45"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-retro-primary uppercase">National General Director (co-founder)</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-retro-muted-light font-bold mt-1 font-body">
                                        <span className="text-retro-secondary underline decoration-dotted underline-offset-2">Hughes do Brasil</span>
                                        <span className="text-retro-primary">•</span>
                                        <span className="bg-retro-background-dark px-2 border border-retro-muted-light">2013 - 2016</span>
                                    </div>
                                </div>
                                <p className="text-retro-text-light font-body mb-3 font-medium">
                                    Supervision of customer service operations across multiple units, focusing on client retention and satisfaction in telecommunications services.
                                </p>
                            </div>

                            <div className="relative pl-10 border-l-4 border-retro-primary pb-0 last:pb-0">
                                <div className="absolute -left-[14px] top-1 w-6 h-6 rounded-none bg-retro-background-dark border-4 border-retro-primary rotate-45"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-retro-primary uppercase">Special Projects Coordinator</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-retro-muted-light font-bold mt-1 font-body">
                                        <span className="text-retro-secondary underline decoration-dotted underline-offset-2">Blue Interactive</span>
                                        <span className="text-retro-primary">•</span>
                                        <span className="bg-retro-background-dark px-2 border border-retro-muted-light">2010 - 2013</span>
                                    </div>
                                </div>
                                <p className="text-retro-text-light font-body font-medium">
                                    Management of technology projects applied to consumer care and digital interfaces.
                                </p>
                            </div>
                        </div>

                        {/* Education */}
                        <div className="pt-10">
                            <h3 className="text-2xl font-black text-retro-primary mb-6 pb-3 border-b-4 border-double border-retro-primary uppercase tracking-wide flex items-center gap-3">
                                <span className="material-icons text-retro-secondary text-3xl">school</span> Academic Background
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-retro-card-light p-6 border-2 border-retro-primary shadow-[4px_4px_0px_0px_rgba(59,47,47,0.1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(59,47,47,0.15)] transition-all">
                                    <div className="text-retro-secondary text-sm font-black mb-1 uppercase tracking-wider font-body">Executive MBA</div>
                                    <h4 className="text-lg font-bold text-retro-primary font-serif leading-tight">Business Management & Innovation</h4>
                                    <p className="text-retro-text-light font-medium text-sm mt-3 font-body">Fundação Getulio Vargas (FGV)</p>
                                    <div className="mt-3 border-t border-dashed border-retro-muted-light pt-2">
                                        <p className="text-retro-muted-light font-bold text-xs uppercase font-body flex items-center gap-1">
                                            <span className="material-icons text-[14px]">event</span> Completed in 2018
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-retro-card-light p-6 border-2 border-retro-primary shadow-[4px_4px_0px_0px_rgba(59,47,47,0.1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(59,47,47,0.15)] transition-all">
                                    <div className="text-retro-secondary text-sm font-black mb-1 uppercase tracking-wider font-body">Bachelor&apos;s Degree</div>
                                    <h4 className="text-lg font-bold text-retro-primary font-serif leading-tight">Computer Science & Marketing</h4>
                                    <p className="text-retro-text-light font-medium text-sm mt-3 font-body">Universidade de São Paulo (USP)</p>
                                    <div className="mt-3 border-t border-dashed border-retro-muted-light pt-2">
                                        <p className="text-retro-muted-light font-bold text-xs uppercase font-body flex items-center gap-1">
                                            <span className="material-icons text-[14px]">event</span> Completed in 2009
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-retro-card-dark p-6 border-2 border-retro-primary shadow-[4px_4px_0px_0px_rgba(211,84,0,0.2)] md:col-span-2 relative overflow-hidden">
                                    {/* Small watermark stamp effect */}
                                    <div className="absolute -right-4 -bottom-4 opacity-5 border-4 border-retro-primary rounded-full w-32 h-32 flex items-center justify-center transform -rotate-12">
                                        <span className="font-black text-3xl uppercase tracking-widest text-retro-primary">Certified</span>
                                    </div>
                                    <div className="relative z-10">
                                        <div className="text-retro-primary text-sm font-black mb-1 uppercase tracking-wider font-body">International Certification</div>
                                        <h4 className="text-xl font-bold text-retro-primary font-serif leading-tight">AI for Business Strategy</h4>
                                        <p className="text-retro-text-light font-bold text-base mt-2 font-body italic">MIT Sloan School of Management</p>
                                        <div className="mt-3 inline-block bg-retro-secondary text-retro-card-light px-3 py-1 font-bold text-xs uppercase font-body">
                                            Class of 2023
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>

            <footer className="bg-retro-card-dark py-10 mt-12 border-t-8 border-retro-primary border-double">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-retro-primary font-body font-bold">
                    <div className="text-sm tracking-wider uppercase">
                        © 2024 Alceu Passos. All rights reserved.
                    </div>
                    <div className="flex gap-4">
                        <a className="hover:text-retro-secondary transition-colors" href="mailto:alceupassos@gmail.com"><span className="material-icons border-2 border-retro-primary rounded-full p-2 bg-retro-background-light">email</span></a>
                        <a className="hover:text-retro-secondary transition-colors" href="#"><span className="material-icons border-2 border-retro-primary rounded-full p-2 bg-retro-background-light">share</span></a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
