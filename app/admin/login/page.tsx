import classes from "../admin.module.css"
import { Metadata } from "next";
import LoginForm from "@/components/admin/LoginForm";


export const metadata: Metadata = {
  title: "Admin login | Snude Pelspleje",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLoginPage() {
  return (
    <section className={classes.page}>
      <header className={classes.header}>
        <div>
          <h1 className={classes.title}>Admin login</h1>
          <p className={classes.subtitle}>
          Log ind for at administrere bookinger.
          </p>
        </div>
      </header>
      <div className={classes.content}>
        <LoginForm/>
      </div>
    </section>
  );
}
