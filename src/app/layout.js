import Navbar from "@/components/Layout/Navbar";
import Footer from "@/components/Layout/Footer";
import "./globals.css";

export const metadata = {
  title: "TAKO LENS - Công Cụ Quy Đổi Độ Cận Sang Độ Lens Chuẩn Xác",
  description:
    "Nhập thông số SPH và CYL trên phiếu đo mắt để tính ngay độ kính áp tròng phù hợp cho cả 2 mắt.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>
        <div className="app-wrapper">
          <Navbar />
          <div className="app-main">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}