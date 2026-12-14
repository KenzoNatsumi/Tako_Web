"use client";

import { useState, useMemo } from "react";
import {
  SPH_OPTIONS,
  CYL_OPTIONS,
  lookupLensPrescription,
} from "@/data/lensConversionData";
import ReceiptPreview from "./ReceiptPreview";
import styles from "./LensConverter.module.css";

export default function LensConverter() {
  const [od, setOd] = useState({ sph: "2.50", cyl: "0.75" });
  const [os, setOs] = useState({ sph: "2.00", cyl: "0.00" });
  const [stepMode, setStepMode] = useState("coarse");
  const [activeField, setActiveField] = useState(null);
  const [copied, setCopied] = useState(false);

  const fanpageUrl =
    process.env.NEXT_PUBLIC_FANPAGE_URL || "https://www.facebook.com";

  const odResult = useMemo(() => lookupLensPrescription(od.sph, od.cyl), [od]);
  const osResult = useMemo(() => lookupLensPrescription(os.sph, os.cyl), [os]);

  const getRecommendedPower = (res) => {
    if (stepMode === "fine") {
      return res.rec === "l" ? res.fine_l : res.fine_e;
    }
    return res.rec === "l" ? res.coarse_l : res.coarse_e;
  };

  const finalOdPower = getRecommendedPower(odResult);
  const finalOsPower = getRecommendedPower(osResult);

  const handleCopyOdToOs = () => {
    setOs({ ...od });
  };

  const handleCopyResult = async () => {
    const stepText =
      stepMode === "fine" ? "bước 0.25 (trong suốt)" : "bước 0.50 (lens màu)";
    const summaryText = [
      `Kết quả quy đổi độ lens (${stepText}):`,
      `- Mắt phải (OD): ${finalOdPower} (Phiếu: SPH -${od.sph}, CYL -${od.cyl})`,
      `- Mắt trái (OS): ${finalOsPower} (Phiếu: SPH -${os.sph}, CYL -${os.cyl})`,
      `Nhờ shop tư vấn thêm giúp mình dòng lens phù hợp với độ này nhé!`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      alert(summaryText);
    }
  };

  const renderEyeInput = (eyeKey, label, badge, values, setter) => (
    <div className={styles.eyeCard}>
      <div className={styles.eyeHeader}>
        <span className={styles.eyeBadge}>{badge}</span>
        <span className={styles.eyeLabel}>{label}</span>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor={`${eyeKey}-sph`}>
            Độ cận (SPH)
          </label>
          <select
            id={`${eyeKey}-sph`}
            className={styles.select}
            value={values.sph}
            onFocus={() => setActiveField({ eye: eyeKey, field: "sph" })}
            onMouseEnter={() => setActiveField({ eye: eyeKey, field: "sph" })}
            onBlur={() => setActiveField(null)}
            onChange={(e) => setter({ ...values, sph: e.target.value })}
          >
            {SPH_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor={`${eyeKey}-cyl`}>
            Độ loạn (CYL)
          </label>
          <select
            id={`${eyeKey}-cyl`}
            className={styles.select}
            value={values.cyl}
            onFocus={() => setActiveField({ eye: eyeKey, field: "cyl" })}
            onMouseEnter={() => setActiveField({ eye: eyeKey, field: "cyl" })}
            onBlur={() => setActiveField(null)}
            onChange={(e) => setter({ ...values, cyl: e.target.value })}
          >
            {CYL_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );

  const renderEyeResult = (title, res) => {
    const exactVal = stepMode === "fine" ? res.fine_e : res.coarse_e;
    const lightVal = stepMode === "fine" ? res.fine_l : res.coarse_l;

    return (
      <div className={styles.resultCard}>
        <div className={styles.resultHeader}>
          <strong>{title}</strong>
          <span className={styles.caseTag}>{res.case}</span>
        </div>

        <div className={styles.powerRow}>
          <div
            className={`${styles.powerBox} ${
              res.rec === "e" ? styles.powerBoxRec : ""
            }`}
          >
            {res.rec === "e" && <span className={styles.recBadge}>Khuyến nghị</span>}
            <div className={styles.powerLabel}>Độ rõ nét (Exact)</div>
            <div className={styles.powerValue}>{exactVal}</div>
            <div className={styles.powerSub}>Ưu tiên nhìn xa sắc nét</div>
          </div>

          <div
            className={`${styles.powerBox} ${
              res.rec === "l" ? styles.powerBoxRec : ""
            }`}
          >
            {res.rec === "l" && <span className={styles.recBadge}>Khuyến nghị</span>}
            <div className={styles.powerLabel}>Độ êm mắt (Light)</div>
            <div className={styles.powerValue}>{lightVal}</div>
            <div className={styles.powerSub}>Hạn chế mỏi, choáng mắt</div>
          </div>
        </div>

        {res.note && <div className={styles.noteAlert}>{res.note}</div>}
      </div>
    );
  };

  return (
    <section className={styles.container}>
      <header className={styles.header}>
        <span className={styles.badge}>CÔNG CỤ QUY ĐỔI QUANG HỌC</span>
        <h1 className={styles.title}>Quy Đổi Độ Cận Kính Gọng Sang Độ Lens</h1>
        <p className={styles.subtitle}>
          Nhập thông số từ phiếu đo mắt để biết chính xác độ kính áp tròng phù hợp cho từng bên mắt.
        </p>
      </header>

      <div className={styles.topGrid}>
        <div className={styles.inputPanel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>1. Nhập thông số từ phiếu đo mắt</h2>
            <button
              type="button"
              className={styles.syncBtn}
              onClick={handleCopyOdToOs}
            >
              Đồng bộ 2 mắt giống nhau
            </button>
          </div>

          {renderEyeInput("od", "Mắt Phải", "OD / R", od, setOd)}
          {renderEyeInput("os", "Mắt Trái", "OS / L", os, setOs)}

          <div className={styles.modeSwitchWrap}>
            <span className={styles.label}>
              Chọn dải bước nhảy độ của loại lens bạn định dùng:
            </span>
            <div className={styles.modeSwitch}>
              <button
                type="button"
                className={`${styles.modeBtn} ${
                  stepMode === "coarse" ? styles.modeBtnActive : ""
                }`}
                onClick={() => setStepMode("coarse")}
              >
                Bước nhảy 0.50 (Lens màu)
              </button>
              <button
                type="button"
                className={`${styles.modeBtn} ${
                  stepMode === "fine" ? styles.modeBtnActive : ""
                }`}
                onClick={() => setStepMode("fine")}
              >
                Bước nhảy 0.25 (Lens trong suốt)
              </button>
            </div>
          </div>
        </div>

        <ReceiptPreview od={od} os={os} activeField={activeField} />
      </div>

      <div className={styles.resultGrid}>
        {renderEyeResult("Kết quả Mắt Phải (OD)", odResult)}
        {renderEyeResult("Kết quả Mắt Trái (OS)", osResult)}
      </div>

      <div className={styles.summaryBanner}>
        <div className={styles.summaryContent}>
          <div className={styles.summaryTitle}>Độ lens khuyến nghị nên sử dụng</div>
          <div className={styles.summaryEyes}>
            <div className={styles.summaryEyeItem}>
              <span className={styles.summaryEyeTitle}>Mắt Phải (OD):</span>
              <span className={styles.summaryEyeVal}>{finalOdPower}</span>
            </div>
            <div className={styles.summaryEyeItem}>
              <span className={styles.summaryEyeTitle}>Mắt Trái (OS):</span>
              <span className={styles.summaryEyeVal}>{finalOsPower}</span>
            </div>
          </div>
          <p className={styles.summaryHint}>
            Cần tư vấn thêm về đường kính (DIA), độ ẩm hay loại lens phù hợp với mắt? Nhắn tin trực tiếp cho Fanpage nhé.
          </p>
        </div>

        <div className={styles.bannerActions}>
          <button
            type="button"
            className={styles.copyBtn}
            onClick={handleCopyResult}
          >
            {copied ? "Đã copy thông số!" : "Copy kết quả"}
          </button>

          <a
            href={fanpageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.fbBtn}
          >
            Inbox Fanpage tư vấn
          </a>
        </div>
      </div>

      <div className={styles.guideSection}>
        <h2 className={styles.guideTitle}>Nguyên lý tính toán 2 bước chuẩn nhãn khoa</h2>
        <div className={styles.formulaGrid}>
          <div className={styles.formulaCard}>
            <span className={styles.formulaStep}>Bước 1: Cầu tương đương (SE)</span>
            <p className={styles.formulaMath}>SE = SPH + (CYL / 2)</p>
            <p className={styles.powerSub}>
              Gộp một nửa độ loạn vào độ cận để quy về thấu kính cầu tương đương khi dùng lens mềm thông thường.
            </p>
          </div>
          <div className={styles.formulaCard}>
            <span className={styles.formulaStep}>Bước 2: Bù trừ khoảng cách đỉnh</span>
            <p className={styles.formulaMath}>Fc = SE / (1 - 0.012 × SE)</p>
            <p className={styles.powerSub}>
              Kính gọng cách giác mạc ~12mm trong khi lens áp sát mắt, do đó từ -4.00 trở lên độ lens cần giảm nhẹ để không bị chói, nhức mắt.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}