"use client";

import classes from "../admin.module.css"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";
import Input from "@/components/controls/Input";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      setError("Forkert email eller adgangskode.");
      return;
    }

    router.push("/admin/bookings");
    router.refresh();
  }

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
        <form onSubmit={handleLogin} className={classes.form}>
          <Input
              label="Email"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
          />

          <Input
              label="Adgangskode"
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
          />

          {error && <p role="alert">{error}</p>}
          <button type="submit" disabled={loading} className="btn">
              {loading ? "Logger ind..." : "Log ind"}
          </button>
        </form>
      </div>
    </section>
  );
}
