import  Link  from "next/link";
import styles from "@/components/styles/Navbar.module.css";

export default function Navbar(){

    return(
        <nav className={styles.navbar}>
            <Link className={styles.logoText} href="/">
                Smart City
            </Link>

            <div className={styles.navLinks}>
                <Link className={styles.link} href="/">Home</Link>
                <Link className={styles.link} href="/about">About</Link>
                <Link className={styles.link} href="/contact">Contact</Link>
            </div>
        <button className={styles.menuButton}>
            <img className={styles.menuImage} src="/images/menu.png" alt="menu button" />
        </button>

        </nav>
    );
}