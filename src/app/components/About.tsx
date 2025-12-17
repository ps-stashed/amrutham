import styles from "./About.module.css";

export default function About() {
    return (
        <section id="about" className={styles.aboutSection}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <h2 className={styles.heading}>Our Story</h2>
                    <p className={styles.text}>
                        "Amrutham" means Nectar of Immortality. We believe that food, when prepared with devotion and pure ingredients, becomes Prasad.
                    </p>
                    <p className={styles.text}>
                        Located in the heart of Hyderabad, Amrutham Pure Vegetarian brings you the authentic taste of South Indian home-cooked meals.
                        From our crispy dosas to our wholesome thalis, every dish is prepared in a hygienic, pure vegetarian kitchen, ensuring not just taste but also well-being.
                    </p>
                    <div className={styles.features}>
                        <div className={styles.feature}>
                            <span className={styles.icon}>🌿</span>
                            <h3>100% Pure Veg</h3>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.icon}>🏠</span>
                            <h3>Homely Taste</h3>
                        </div>
                        <div className={styles.feature}>
                            <span className={styles.icon}>✨</span>
                            <h3>Hygienic</h3>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
