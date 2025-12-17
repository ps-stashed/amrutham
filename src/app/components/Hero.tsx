"use client";
import styles from "./Hero.module.css";
import Image from "next/image";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay}></div>
            <Image
                src="/assets/images/hero_feast.png"
                alt="South Indian Feast"
                fill
                className={styles.bgImage}
                priority
                quality={100}
            />
            <div className={styles.content}>
                <div className={styles.badge}>Est. 2025</div>
                <h1 className={styles.title}>amrutham</h1>
                <h2 className={styles.subtitle}>PURE VEGETARIAN</h2>
                <div className={styles.divider}></div>
                <p className={styles.tagline}>
                    Traditional Meals &mdash; Mindful Treats
                </p>
                <p className={styles.description}>
                    Experience the divine taste of authentic South Indian cuisine.
                    Prepared with devotion, served with love.
                </p>
                <div className={styles.actions}>
                    <a href="#menu" className={styles.primaryBtn}>View Menu</a>
                    <a href="#location" className={styles.secondaryBtn}>Visit Us</a>
                </div>
            </div>
        </section>
    );
}
