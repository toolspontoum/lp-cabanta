"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
    { name: "Gargalos", href: "#pain-points" },
    { name: "Soluções", href: "#features" },
    { name: "Engenharia", href: "#workflow" },
    { name: "Investimento", href: "#pricing" },
    { name: "Depoimentos", href: "#testimonials" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.querySelector(id);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
        setIsMobileMenuOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? "py-4 bg-black/80 backdrop-blur-xl border-b border-white/5" : "py-8 bg-transparent"
                }`}
        >
            <div className="container mx-auto max-w-7xl px-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                    <img src="/logo.png" alt="Cabanta Logo" className="w-8 h-8 object-contain" />
                    <span className="text-white text-xl font-serif tracking-[0.2em] uppercase">Cabanta</span>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => scrollToSection(link.href)}
                            className="text-[10px] text-zinc-400 font-black tracking-[0.3em] uppercase hover:text-cabanta-gold transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-cabanta-gold transition-all duration-300 group-hover:w-full group-hover:left-0" />
                        </button>
                    ))}
                </div>

                {/* Right Action */}
                <div className="hidden md:flex items-center gap-4">
                    <a
                        href="https://cabanta.vercel.app/"
                        className="px-6 py-2 border border-white/10 text-zinc-400 text-[10px] font-black tracking-[0.2em] uppercase hover:bg-white hover:text-black transition-all duration-500"
                    >
                        Entrar
                    </a>
                    <button
                        onClick={() => scrollToSection("#cta")}
                        className="px-6 py-2 bg-cabanta-gold border border-cabanta-gold text-black text-[10px] font-black tracking-[0.2em] uppercase hover:bg-white hover:border-white transition-all duration-500 flex items-center gap-2"
                    >
                        Falar com Consultor
                        <ChevronRight className="w-3 h-3" />
                    </button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-white"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 top-[72px] bg-black/95 backdrop-blur-2xl z-40 md:hidden p-8"
                    >
                        <div className="flex flex-col gap-8">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => scrollToSection(link.href)}
                                    className="text-2xl font-serif text-white text-left tracking-tight border-b border-white/5 pb-4"
                                >
                                    {link.name}
                                </button>
                            ))}
                            <button
                                onClick={() => scrollToSection("#cta")}
                                className="mt-4 px-8 py-5 bg-cabanta-gold text-black font-black tracking-[0.3em] text-xs uppercase"
                            >
                                Solicitar Agenda
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
