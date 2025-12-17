import styles from "./Location.module.css";

export default function Location() {
    return (
        <section id="location" className={styles.location}>
            <div className={styles.container}>
                <h2 className={styles.heading}>Visit Us</h2>
                <div className={styles.mapWrapper}>
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.665773862464!2d78.3768757!3d17.3942133!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb958fe286794f%3A0x5a72d672573f5e86!2sAmrutham%20Pure%20Vegetarian!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        title="Amrutham Location"
                    ></iframe>
                </div>
            </div>
        </section>
    );
}
