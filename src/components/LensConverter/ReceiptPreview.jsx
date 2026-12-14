import styles from "./LensConverter.module.css";

export default function ReceiptPreview({ od, os, activeField }) {
  const formatVal = (val) =>
    Number(val) === 0 ? "0.00" : `-${Number(val).toFixed(2)}`;

  const isHighlighted = (eye, field) =>
    activeField?.eye === eye && activeField?.field === field;

  return (
    <div className={styles.receiptCard}>
      <div className={styles.receiptTop}>
        <div>
          <div className={styles.receiptBrand}>HUVITZ AUTO REFRACTOMETER</div>
          <div className={styles.receiptModel}>HRK-8000A • PHIẾU ĐO KHÚC XẠ</div>
        </div>
        <span className={styles.receiptSub}>VD: 12.0 mm</span>
      </div>

      <table className={styles.receiptTable}>
        <thead>
          <tr>
            <th>MẮT</th>
            <th>SPH (Cầu)</th>
            <th>CYL (Loạn)</th>
            <th>AXIS (Trục)</th>
          </tr>
        </thead>
        <tbody>
          <tr className={activeField?.eye === "od" ? styles.receiptRowActive : ""}>
            <td className={styles.receiptCell}>
              <strong>&lt;R&gt;</strong> (OD - Phải)
            </td>
            <td
              className={`${styles.receiptCell} ${
                isHighlighted("od", "sph") ? styles.receiptCellHighlight : ""
              }`}
            >
              {formatVal(od.sph)}
            </td>
            <td
              className={`${styles.receiptCell} ${
                isHighlighted("od", "cyl") ? styles.receiptCellHighlight : ""
              }`}
            >
              {formatVal(od.cyl)}
            </td>
            <td className={styles.receiptCell}>
              {Number(od.cyl) > 0 ? "180" : "---"}
            </td>
          </tr>

          <tr className={activeField?.eye === "os" ? styles.receiptRowActive : ""}>
            <td className={styles.receiptCell}>
              <strong>&lt;L&gt;</strong> (OS - Trái)
            </td>
            <td
              className={`${styles.receiptCell} ${
                isHighlighted("os", "sph") ? styles.receiptCellHighlight : ""
              }`}
            >
              {formatVal(os.sph)}
            </td>
            <td
              className={`${styles.receiptCell} ${
                isHighlighted("os", "cyl") ? styles.receiptCellHighlight : ""
              }`}
            >
              {formatVal(os.cyl)}
            </td>
            <td className={styles.receiptCell}>
              {Number(os.cyl) > 0 ? "180" : "---"}
            </td>
          </tr>
        </tbody>
      </table>

      <p className={styles.receiptLegend}>
        * Mẹo đọc phiếu: Chỉ cần nhập đúng 2 cột <strong>SPH</strong> (độ cận) và{" "}
        <strong>CYL</strong> (độ loạn). Ký hiệu <strong>R / OD</strong> là mắt phải,{" "}
        <strong>L / OS</strong> là mắt trái.
      </p>
    </div>
  );
}