import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Portal Admin & Fasilitator",
  description:
    "Kelola pendaftaran Creative Class & Development Program, jadwal konsultasi Growth Session, SOP Sistem Rujukan, dan undangan Sharing Session GUICO.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
