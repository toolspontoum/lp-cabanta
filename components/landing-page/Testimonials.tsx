"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

const testimonials = [
    {
        name: "Dr. Roberto Silveira",
        role: "Tabelião de Notas",
        serventia: "15º Tabelionato de Capital",
        metric: "Alta Performance Operacional",
        content: "O Cabanta não apenas automatizou nossas minutas, ele blindou nossa serventia contra erros humanos que antes eram o nosso maior desafio na gestão de riscos.",
        record: "CASO_ESTUDO_001"
    },
    {
        name: "Dra. Ana Beatriz Costa",
        role: "Oficiala de Registro",
        serventia: "Ofício Único de Atibaia",
        metric: "Agilidade no Fluxo de Atos",
        content: "A agilidade na confecção dos atos permitiu que nossa equipe focasse única e exclusivamente na excelência do atendimento aos nossos clientes.",
        record: "CASO_ESTUDO_002"
    },
    {
        name: "Dr. Marcos Vinícius",
        role: "Substituto",
        serventia: "Tabelionato de Gramado",
        metric: "Precisão na Qualificação",
        content: "Implementar o Cabanta foi o marco divisor entre uma gestão burocrática e uma unidade de atendimento moderna, eficiente e segura.",
        record: "CASO_ESTUDO_003"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-40 px-4 relative overflow-hidden bg-[#050505]/30">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-32 flex flex-col items-center text-center"
                >
                    <div className="text-cabanta-gold text-[10px] font-black tracking-[0.5em] mb-4 block uppercase">Depoimentos</div>
                    <h2 className="text-4xl md:text-6xl font-serif text-white mb-8 tracking-tighter">
                        Reconhecimento <span className="text-gold italic opacity-80 decoration-cabanta-gold/20 underline underline-offset-[16px]">Notarial.</span>
                    </h2>
                    <p className="text-zinc-500 max-w-2xl text-lg font-light tracking-wide lg:px-10">
                        A eficiência do Cabanta é reconhecida por quem detém a fé pública. Líderes do setor que escolheram a modernização técnica.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-stretch">
                    {testimonials.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.15 }}
                            className="relative p-12 border border-white/5 bg-black hover:border-cabanta-gold/20 transition-all duration-700 overflow-hidden flex flex-col h-full"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-5">
                                <ShieldCheck className="w-24 h-24 text-cabanta-gold" />
                            </div>

                            <div className="text-[9px] text-zinc-700 font-black tracking-[0.3em] mb-10 block uppercase font-mono">{item.record}</div>

                            <div className="flex-grow">
                                <p className="text-zinc-300 text-lg md:text-xl font-serif leading-relaxed italic mb-10">
                                    &ldquo;{item.content}&rdquo;
                                </p>
                            </div>

                            <div className="pt-10 border-t border-white/5 space-y-4">
                                <div className="text-cabanta-gold text-xs font-black tracking-widest uppercase">{item.metric}</div>
                                <div>
                                    <div className="text-white text-lg font-serif">{item.name}</div>
                                    <div className="text-zinc-500 text-[10px] font-bold tracking-widest uppercase">{item.role}</div>
                                    <div className="text-zinc-700 text-[11px] font-medium mt-1">{item.serventia}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
