/* eslint-disable @next/next/no-img-element */
import React from 'react';

export default function Page() {
    return (
        <div className="antialiased dark bg-pt-background-dark text-pt-text-dark min-h-screen">

            <header className="bg-pt-primary text-white py-12 px-6 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-pt-secondary opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
                    <div className="flex-shrink-0">
                        <img alt="Alceu Passos Portrait" className="w-40 h-40 md:w-56 md:h-56 rounded-full border-4 border-pt-secondary object-cover shadow-xl" src="/fotosAlceufundopainting.jpg" />
                    </div>
                    <div className="text-center md:text-left space-y-3">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white">ALCEU PASSOS</h1>
                        <div className="h-1 w-24 bg-pt-secondary mx-auto md:mx-0 rounded-full"></div>
                        <h2 className="text-xl md:text-2xl font-light text-gray-200 max-w-2xl">
                            Diretor de Operações e Hospitalidade | Especialista em Jornada do Cliente &amp; Inovação (IA)
                        </h2>
                        <p className="text-gray-300 italic text-sm mt-2 max-w-xl">&quot;Transformando a experiência do cliente através da inovação e excelência operacional.&quot;</p>
                    </div>
                </div>
            </header>
            <main className="max-w-6xl mx-auto py-12 px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <aside className="lg:col-span-4 space-y-8">
                        <div className="bg-pt-card-light dark:bg-pt-card-dark p-6 rounded-lg shadow-md border-t-4 border-pt-secondary">
                            <h3 className="text-xl font-bold text-pt-primary dark:text-white mb-6 flex items-center gap-2">
                                <span className="material-icons text-pt-secondary">contacts</span> Contato
                            </h3>
                            <ul className="space-y-4">
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-pt-muted-light dark:text-pt-muted-dark text-lg mt-1">location_on</span>
                                    <span className="text-gray-700 dark:text-gray-300">São Paulo, Brasil</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-pt-muted-light dark:text-pt-muted-dark text-lg mt-1">email</span>
                                    <a className="text-gray-700 dark:text-gray-300 hover:text-pt-secondary transition-colors" href="#">alceupassos@gmail.com</a>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-pt-muted-light dark:text-pt-muted-dark text-lg mt-1">phone</span>
                                    <span className="text-gray-700 dark:text-gray-300">+55 (11) 96737-7373</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="material-icons text-pt-muted-light dark:text-pt-muted-dark text-lg mt-1">link</span>
                                    <a className="text-gray-700 dark:text-gray-300 hover:text-pt-secondary transition-colors" href="#">linkedin.com/in/alceupassos</a>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-pt-card-light dark:bg-pt-card-dark p-6 rounded-lg shadow-md border-t-4 border-pt-secondary">
                            <h3 className="text-xl font-bold text-pt-primary dark:text-white mb-6 flex items-center gap-2">
                                <span className="material-icons text-pt-secondary">psychology</span> Expertise
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">Gestão de Hospitalidade</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-pt-primary dark:bg-pt-secondary h-2 rounded-full" style={{ width: '100%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">Inteligência Artificial &amp; Inovação</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-pt-primary dark:bg-pt-secondary h-2 rounded-full" style={{ width: '90%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">Gestão Operacional</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-pt-primary dark:bg-pt-secondary h-2 rounded-full" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">Liderança de Equipes</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-pt-primary dark:bg-pt-secondary h-2 rounded-full" style={{ width: '95%' }}></div>
                                    </div>
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <span className="font-medium text-gray-700 dark:text-gray-300">Customer Experience (CX)</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                        <div className="bg-pt-primary dark:bg-pt-secondary h-2 rounded-full" style={{ width: '90%' }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-pt-card-light dark:bg-pt-card-dark p-6 rounded-lg shadow-md border-t-4 border-pt-secondary">
                            <h3 className="text-xl font-bold text-pt-primary dark:text-white mb-6 flex items-center gap-2">
                                <span className="material-icons text-pt-secondary">language</span> Idiomas
                            </h3>
                            <ul className="space-y-3">
                                <li className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                                    <span className="text-gray-700 dark:text-gray-300">Português</span>
                                    <span className="text-pt-secondary font-semibold text-sm">Nativo</span>
                                </li>
                                <li className="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 pb-2">
                                    <span className="text-gray-700 dark:text-gray-300">Inglês</span>
                                    <span className="text-pt-secondary font-semibold text-sm">Fluente</span>
                                </li>
                                <li className="flex justify-between items-center">
                                    <span className="text-gray-700 dark:text-gray-300">Espanhol</span>
                                    <span className="text-pt-secondary font-semibold text-sm">Avançado</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-pt-primary text-white p-6 rounded-lg shadow-md text-center">
                            <span className="material-icons text-pt-secondary text-4xl mb-2">format_quote</span>
                            <p className="font-display italic text-lg leading-relaxed">
                                &quot;A hospitalidade moderna reside na intersecção entre o toque humano insubstituível e a eficiência silenciosa da tecnologia.&quot;
                            </p>
                        </div>
                    </aside>
                    <section className="lg:col-span-8 space-y-10">
                        <div className="bg-pt-card-light dark:bg-pt-card-dark p-8 rounded-lg shadow-sm border-l-4 border-pt-primary dark:border-pt-secondary">
                            <h3 className="text-2xl font-bold text-pt-primary dark:text-white mb-4 font-display">Resumo Executivo</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                                Executivo sênior com vasta experiência no setor de atendimento a clientes e serviços de alto padrão. Visionário na aplicação de Inteligência Artificial para otimização da jornada do cliente e processos operacionais. Histórico comprovado de liderança em transformações digitais e gestão de grandes operações, focando sempre na entrega de valor e experiências memoráveis.
                            </p>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                Especialista em alinhar estratégias de negócios com inovações tecnológicas, mantendo a essência do serviço humanizado. Capacidade demonstrada de liderar equipes multidisciplinares e impulsionar o crescimento sustentável de receitas em ambientes competitivos.
                            </p>
                        </div>
                        <div className="space-y-8">
                            <h3 className="text-2xl font-bold text-pt-primary dark:text-white pb-2 border-b border-gray-200 dark:border-gray-700 font-display flex items-center gap-3">
                                <span className="material-icons text-pt-secondary">work</span> Experiência Profissional
                            </h3>
                            <div className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-6 last:pb-0">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-pt-secondary border-4 border-white dark:border-pt-background-dark"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">Consultor Sênior de Estratégia e Operações</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-pt-primary dark:text-pt-secondary">angra.io</span>
                                        <span>•</span>
                                        <span>2022 - Presente</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 mb-3">
                                    Liderança de projetos estratégicos focados na integração de soluções de IA para o setor de hospitalidade de luxo. Desenvolvimento de roadmaps de transformação digital para resorts e cadeias hoteleiras.
                                </p>
                                <ul className="list-disc list-inside text-gray-600 dark:text-gray-300 text-sm space-y-1">
                                    <li>Implementação de sistemas preditivos para personalização da experiência do hóspede.</li>
                                    <li>Otimização de processos operacionais reduzindo custos em 15%.</li>
                                </ul>
                            </div>
                            <div className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-6 last:pb-0">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 border-4 border-white dark:border-pt-background-dark"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">Diretor de Operações</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-pt-primary dark:text-pt-secondary">Sonora Energy</span>
                                        <span>•</span>
                                        <span>2019 - 2022</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 mb-3">
                                    Gestão completa das operações corporativas e de facilities, garantindo padrões de excelência em serviços internos e experiência dos colaboradores.
                                </p>
                            </div>
                            <div className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-6 last:pb-0">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 border-4 border-white dark:border-pt-background-dark"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">Head de Inovação e Treinamento</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-pt-primary dark:text-pt-secondary">Dhignity Institute</span>
                                        <span>•</span>
                                        <span>2016 - 2019</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300 mb-3">
                                    Desenvolvimento de programas de liderança e capacitação em hospitalidade para executivos C-level. Criação de metodologias proprietárias de atendimento ao cliente.
                                </p>
                            </div>
                            <div className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-6 last:pb-0">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 border-4 border-white dark:border-pt-background-dark"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">Diretor Geral Nacional(cofounder)</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-pt-primary dark:text-pt-secondary">Hughes do Brasil</span>
                                        <span>•</span>
                                        <span>2013 - 2016</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Supervisão de operações de serviço ao cliente em múltiplas unidades, focando na retenção e satisfação do cliente em serviços de telecomunicações.
                                </p>
                            </div>
                            <div className="relative pl-8 border-l-2 border-gray-200 dark:border-gray-700 pb-0 last:pb-0">
                                <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 dark:bg-gray-600 border-4 border-white dark:border-pt-background-dark"></div>
                                <div className="mb-4">
                                    <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">Coordenador de Projetos Especiais</h4>
                                    <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        <span className="font-semibold text-pt-primary dark:text-pt-secondary">Blue Interactive</span>
                                        <span>•</span>
                                        <span>2010 - 2013</span>
                                    </div>
                                </div>
                                <p className="text-gray-600 dark:text-gray-300">
                                    Gestão de projetos de tecnologia aplicados ao atendimento ao consumidor e interfaces digitais.
                                </p>
                            </div>
                        </div>
                        <div className="pt-8">
                            <h3 className="text-2xl font-bold text-pt-primary dark:text-white mb-6 font-display flex items-center gap-3">
                                <span className="material-icons text-pt-secondary">school</span> Formação Acadêmica
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-pt-card-light dark:bg-pt-card-dark p-5 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-pt-secondary text-sm font-bold mb-1">MBA Executivo</div>
                                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100">Gestão de Negócios e Inovação</h4>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Fundação Getulio Vargas (FGV)</p>
                                    <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">Concluído em 2018</p>
                                </div>
                                <div className="bg-pt-card-light dark:bg-pt-card-dark p-5 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="text-pt-secondary text-sm font-bold mb-1">Bacharelado</div>
                                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100">Ciencias da Computação e Marketing</h4>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Universidade de São Paulo (USP)</p>
                                    <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">Concluído em 2009</p>
                                </div>
                                <div className="bg-pt-card-light dark:bg-pt-card-dark p-5 rounded-lg border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow md:col-span-2">
                                    <div className="text-pt-secondary text-sm font-bold mb-1">Certificação Internacional</div>
                                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100">AI for Business Strategy</h4>
                                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">MIT Sloan School of Management</p>
                                    <p className="text-gray-400 dark:text-gray-500 text-xs mt-2">2023</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
            <footer className="bg-pt-primary text-gray-300 py-8 mt-12 border-t border-gray-700">
                <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="text-sm">
                        © 2024 Alceu Passos. Todos os direitos reservados.
                    </div>
                    <div className="flex gap-4">
                        <a className="hover:text-white transition-colors" href="#"><span className="material-icons">email</span></a>
                        <a className="hover:text-white transition-colors" href="#"><span className="material-icons">share</span></a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
