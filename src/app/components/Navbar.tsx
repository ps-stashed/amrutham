"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logoWrapper}>
                    <span className={styles.logoText}>amrutham</span>
                    <span className={styles.tagline}>PURE VEGETARIAN</span>
                </Link>

                <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.active : ""}`}>
                    <Link href="/" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>
                        Home
                    </Link>
                    <Link href="#menu" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>
                        Menu
                    </Link>
                    <Link href="#about" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>
                        About
                    </Link>
                    <Link href="#contact" className={styles.link} onClick={() => setIsMobileMenuOpen(false)}>
                        Contact
                    </Link>
                </div>

                <button className={styles.hamburger} onClick={toggleMobileMenu} aria-label="Toggle menu">
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ""}`}></span>
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ""}`}></span>
                    <span className={`${styles.bar} ${isMobileMenuOpen ? styles.open : ""}`}></span>
                </button>
            </div>
        </nav>
    );
}
