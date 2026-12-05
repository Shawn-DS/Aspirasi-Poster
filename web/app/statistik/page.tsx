import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import StatisticsDashboard from "@/features/statistics/StatisticsDashboard";

export const metadata: Metadata = {
  title: "Statistik Peserta · Peluang Kedua",
  description: "Lihat perubahan peratusan temu duga (Fasa 1–3) dan susunan keutamaan nilai peserta tanpa identiti.",
};

export default function StatisticsPage() {
  return (
    <main className="statistics-page">
      <div className="statistics-page-inner">
        <a href="/" className="statistics-back"><ArrowLeft size={18} aria-hidden="true" />Kembali ke simulasi</a>
        <header className="statistics-hero-header">
          <span className="statistics-hero-kicker">MPU1032 · PELUANG KEDUA</span>
          <h1 className="statistics-hero-title">Statistik Peserta</h1>
          <p className="statistics-hero-sub">Pilihan semua peserta dikemas kini secara langsung, tanpa identiti.</p>
        </header>
        <StatisticsDashboard />
      </div>
    </main>
  );
}
