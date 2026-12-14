import ShopLogo from "./ShopLogo";
import styles from "./Layout.module.css";

export default function Navbar() {
  const fanpageUrl =
    process.env.NEXT_PUBLIC_FANPAGE_URL || "https://www.facebook.com";

  return (
    <header className={styles.navbar}>
      <div className={styles.navInner}>
        <ShopLogo />

        <nav className={styles.navActions}>
          <a
            href={fanpageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navFbBtn}
          >
            Nhắn Fanpage Tư Vấn
          </a>
        </nav>
      </div>
    </header>
  );
}