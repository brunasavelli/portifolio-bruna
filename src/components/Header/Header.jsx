'use client';

import styles from "./header.module.css";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
    const [isVisible, setIsVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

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

    return (
        <div className={`${styles.header} ${isVisible ? styles.visible : styles.hidden}`}>
            <div className={styles.brand}>BS.</div>
            <div className={styles.links}>
                <ul>
                    <li><Link href="/">Início</Link></li>
                    <li><Link href="/">Sobre Mim</Link></li>
                    <li><a href="#">Contato</a></li>
                </ul>
            </div>
        </div>
    );
}