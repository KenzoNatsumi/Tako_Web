import LensConverter from "@/components/LensConverter/LensConverter";

export const metadata = {
  title: "HI TAKO - Công Cụ Quy Đổi Độ Cận Kính Gọng Sang Độ Lens Chuẩn Xác",
  description:
    "Nhập thông số SPH và CYL trên phiếu đo mắt để tính ngay độ kính áp tròng (lens) phù hợp cho cả 2 mắt.",
};

export default function HomePage() {
  return (
    <main>
      <LensConverter />
    </main>
  );
}