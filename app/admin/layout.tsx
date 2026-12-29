import AdminSidebar from "../../components/admin/AdminSidebar";
import classes from "./layout.module.css";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={classes.layout}>
      <AdminSidebar />

      <div className={classes.content}>
        {children}
      </div>
    </div>
  );
}
