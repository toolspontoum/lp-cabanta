"use client";

/* eslint-disable @next/next/no-img-element */
import { motion } from "framer-motion";
import { ShieldCheck, ArrowUp } from "lucide-react";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="pt-32 pb-16 px-4 relative overflow-hidden bg-black border-t border-white/5">
            <div className="container mx-auto max-w-7xl">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-2 space-y-8">
                        <div className="flex items-center gap-3">
                            <img src="/logo.png" alt="Cabanta Logo" className="w-8 h-8 object-contain" />
                            <span className="text-white text-2xl font-serif tracking-widest uppercase">Cabanta</span>
                        </div>
                        <p className="text-zinc-500 text-sm leading-relaxed max-w-md font-light tracking-wide">
                            Sistema de alta performance projetado para serventias modernas.
                            Segurança jurídica através de inteligência operacional e automação de processos.
                        </p>
                        <div className="flex items-center gap-4 text-zinc-800 text-[10px] font-black tracking-[0.3em] uppercase">
                            <ShieldCheck className="w-4 h-4" /> Compliance e Sigilo Garantidos
                        </div>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-white text-[11px] font-black tracking-[0.4em] uppercase">Soluções</h4>
                        <ul className="space-y-4 text-zinc-600 text-[11px] font-bold tracking-[0.2em] uppercase">
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Automação</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Gestão Digital</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Segurança</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Eficiência</li>
                        </ul>
                    </div>

                    <div className="space-y-8">
                        <h4 className="text-white text-[11px] font-black tracking-[0.4em] uppercase">Contato</h4>
                        <ul className="space-y-4 text-zinc-600 text-[11px] font-bold tracking-[0.2em] uppercase">
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Consultoria</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Suporte</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Apresentação</li>
                            <li className="hover:text-cabanta-gold transition-colors cursor-pointer">Privacidade</li>
                        </ul>
                    </div>
                </div>

                <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="text-zinc-700 text-[9px] font-black tracking-[0.4em] uppercase">
                        © 2026 Cabanta. Todos os direitos reservados.
                    </div>

                    <button
                        onClick={scrollToTop}
                        className="group flex items-center gap-4 text-zinc-700 text-[10px] font-black tracking-[0.4em] uppercase hover:text-cabanta-gold transition-all"
                    >
                        VOLTAR AO TOPO
                        <div className="w-10 h-10 border border-white/5 flex items-center justify-center group-hover:border-cabanta-gold/30">
                            <ArrowUp className="w-3 h-3 group-hover:-translate-y-1 transition-transform" />
                        </div>
                    </button>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cabanta-gold/20 to-transparent" />
        </footer>
    );
}
