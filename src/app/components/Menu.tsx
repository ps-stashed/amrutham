"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Menu.module.css";
import { menuItems, categories } from "../data/menuData";

export default function Menu() {
    const [activeCategory, setActiveCategory] = useState(categories[0]);

    const filteredItems = menuItems.filter(item => item.category === activeCategory);

    return (
        <section id="menu" className={styles.menuSection}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Our Menu</h2>
                <p className={styles.subheading}>Authentic flavors, prepared with devotion</p>

                <div className={styles.categories}>
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`${styles.categoryBtn} ${activeCategory === category ? styles.active : ""}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className={styles.grid}>
                    {filteredItems.map(item => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                {item.image ? (
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className={styles.image}
                                    />
                                ) : (
                                    <div className={styles.placeholderImage}>
                                        <span>Amrutham</span>
                                    </div>
                                )}
                                {item.isBestSeller && <span className={styles.badge}>Bestseller</span>}
                            </div>
                            <div className={styles.details}>
                                <div className={styles.header}>
                                    <h3 className={styles.itemName}>{item.name}</h3>
                                    <span className={styles.price}>₹{item.price}</span>
                                </div>
                                <p className={styles.description}>{item.description}</p>
                                <button className={styles.addButton}>Add to Plate</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
