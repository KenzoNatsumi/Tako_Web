"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Layout.module.css";

export default function ShopLogo() {
  const [imgError, setImgError] = useState(false);

  return (
    <Link href="/" className={styles.logoWrap}>
      {!imgError ? (
        <img
          src="/logo.png"
          alt="Logo Shop"
          className={styles.logoImg}
          onError={() => setImgError(true)}
        />
      ) : (
        <span className={styles.logoFallbackIcon} aria-hidden="true">
          ◉
        </span>
      )}
      <div className={styles.logoTextGroup}>
        <span className={styles.logoName}>HI TAKO</span>
        <span className={styles.logoTagline}>Chuyên Lens Teen - Lens Cosplay 
</span>
      </div>
    </Link>
  );
}