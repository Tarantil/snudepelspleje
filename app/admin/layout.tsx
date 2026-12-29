import { Suspense } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import classes from "./layout.module.css";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={classes.layout}>
      <Suspense fallback={<div />}>
        <AdminSidebar />
      </Suspense>

      <div className={classes.content}>
        {children}
      </div>
    </div>
  );
}
