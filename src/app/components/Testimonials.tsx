import styles from "./Testimonials.module.css";

export default function Testimonials() {
    return (
        <section className={styles.testimonials}>
            <div className={styles.container}>
                <h2 className={styles.heading}>What Our Guests Say</h2>
                <div className={styles.grid}>
                    <div className={styles.card}>
                        <p className={styles.review}>"Amrutham is a pure veg restaurant that offers tasty and wholesome meals. A must visit for South Indian food lovers."</p>
                        <p className={styles.author}>- Google User</p>
                    </div>
                    <div className={styles.card}>
                        <p className={styles.review}>"Authentic South Indian meals to homely flavors. The thali is just divine!"</p>
                        <p className={styles.author}>- Food Critic</p>
                    </div>
                    <div className={styles.card}>
                        <p className={styles.review}>"Best place for Prasadam catering. Pure, hygienic and traditional."</p>
                        <p className={styles.author}>- Regular Customer</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
