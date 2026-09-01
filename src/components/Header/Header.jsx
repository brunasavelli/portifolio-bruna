'use client';

import styles from "./header.module.css";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY > lastScrollY && currentScrollY > 50) {
                setIsVisible(false);
            } else {
                setIsVisible(true);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    function closeMenu() {
        setIsMenuOpen(false);
    }

    return (
        <>
            <div className={`${styles.header} ${isVisible ? styles.visible : styles.hidden}`}>
                <div className={styles.brand}>BS.</div>

                <div className={styles.links}>
                    <ul>
                        <li><Link href="/">Portifólio</Link></li>
                        <li><Link href="/pages/catalogo">Catálogo</Link></li>
                        <li><Link href="/pages/contato">Contato</Link></li>
                    </ul>
                </div>

                <button
                    className={`${styles.burger} ${isMenuOpen ? styles.burgerOpen : ""}`}
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={isMenuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>

            <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.mobileMenuOpen : ""}`}>
                <ul>
                    <li><Link href="/" onClick={closeMenu}>Portifólio</Link></li>
                    <li><Link href="/pages/catalogo" onClick={closeMenu}>Catálogo</Link></li>
                    <li><Link href="/pages/contato" onClick={closeMenu}>Contato</Link></li>
                </ul>
            </div>
        </>
    );
}