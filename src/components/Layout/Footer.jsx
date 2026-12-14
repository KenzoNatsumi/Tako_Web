import ShopLogo from "./ShopLogo";
import styles from "./Layout.module.css";

export default function Footer() {
  const fanpageUrl =
    process.env.NEXT_PUBLIC_FANPAGE_URL || "https://www.facebook.com";

  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.footerCol}>
          <ShopLogo />
          <p className={styles.footerDesc}>
            Sở hữu các dòng lens lens 1 Day – 1 Month – 6 Months, Hi Tako luôn cập nhật những mẫu mới nhất để bạn tha hồ lựa chọn. 
          </p>
          <p className={styles.footerDesc}>
            Đặc biệt, website còn hỗ trợ quy đổi độ cận kính gọng sang độ cận lens, giúp bạn dễ dàng tham khảo và chọn lens phù hợp.
            </p>
        </div>

        <div className={styles.footerCol}>
          <h3 className={styles.footerHeading}>Thông Tin Liên Hệ</h3>
          <ul className={styles.contactList}>
            <li>
              <strong>Hotline / Zalo:</strong>{" "}
              <a href="tel:0906921003" className={styles.footerLink}>
                0906 921 003
              </a>
            </li>
            <li>
              <strong>Địa chỉ:</strong> Phòng E2 đối diện (97/48/1 đường số 8, phường Tăng Nhơn Phú, TP.HCM)
            </li>
            <li>
              <strong>Giờ mở cửa:</strong> 09:00 – 21:00 (vui lòng hẹn trước khi đến) email
            </li>
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h3 className={styles.footerHeading}>Kết Nối Với Shop</h3>
          <p className={styles.footerDesc}>
            Gửi kết quả quy đổi độ qua Fanpage để được nhân viên tư vấn đường kính (DIA) và độ ẩm phù hợp nhất.
          </p>
          <div className={styles.socialGroup}>
            <a
              href={fanpageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialBtnPrimary}
            >
              Fanpage Facebook
            </a>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        © {new Date().getFullYear()} HI TAKO. All rights reserved.
      </div>
    </footer>
  );
}