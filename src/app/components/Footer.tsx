import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer id="contact" className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3 className={styles.logo}>Amrutham</h3>
                    <p className={styles.tagline}>Pure Homely Food</p>
                </div>
                <div className={styles.column}>
                    <h4>Contact Us</h4>
                    <p>Plot No. 126, Alkapoor Township</p>
                    <p>Manikonda, Hyderabad</p>
                    <p>Telangana - 500089</p>
                    <p className={styles.phone}>+91 98765 43210</p>
                </div>
                <div className={styles.column}>
                    <h4>Hours</h4>
                    <p>Mon - Sun</p>
                    <p>7:00 AM - 10:30 PM</p>
                </div>
            </div>
            <div className={styles.copyright}>
                <p>&copy; {new Date().getFullYear()} Amrutham Pure Vegetarian. All rights reserved.</p>
            </div>
        </footer>
    );
}
