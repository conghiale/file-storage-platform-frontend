"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Eye, EyeOff } from "lucide-react";

export function AuthPage({ mode }: { mode: "login" | "register" | "forgot" | "reset" | "verify" }) {
  const [showPassword, setShowPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const copy = {
    login: { title: "Welcome back", text: "Sign in to your VaultSpace workspace", action: "Sign in" },
    register: { title: "Create your account", text: "Start managing files with VaultSpace", action: "Create account" },
    forgot: { title: "Reset your password", text: "Enter your email to receive a secure reset link", action: "Send reset link" },
    reset: { title: "Choose a new password", text: "Create a strong password for your account", action: "Reset password" },
    verify: { title: "Verify your email", text: "Confirm the verification message sent to your inbox", action: "Resend verification" },
  }[mode];

  if (submitted) return (
    <main className="auth-shell"><section className="auth-card success-card"><CheckCircle2 size={46} /><h1>{mode === "forgot" ? "Check your email" : mode === "verify" ? "Verification sent" : "You’re all set"}</h1><p>{mode === "forgot" ? "If an account matches that email, a reset link has been sent." : "This mock flow completed successfully."}</p><Link className="button primary full" href={mode === "login" ? "/app" : "/login"}>{mode === "login" ? "Continue" : "Back to login"}</Link></section></main>
  );

  return (
    <main className="auth-shell">
      <Link href="/explore" className="auth-brand"><span className="brand-mark">V</span><strong>VaultSpace</strong></Link>
      <section className="auth-card">
        <h1>{copy.title}</h1><p>{copy.text}</p>
        <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          {mode === "register" && <label className="field"><span>Display name</span><input required placeholder="Alex Morgan" /></label>}
          {(mode !== "reset" && mode !== "verify") && <label className="field"><span>Email</span><input required type="email" placeholder="you@example.com" /></label>}
          {(mode === "login" || mode === "register" || mode === "reset") && <label className="field"><span>{mode === "reset" ? "New password" : "Password"}</span><div className="password-field"><input required type={showPassword ? "text" : "password"} placeholder="••••••••" /><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></label>}
          {mode === "login" && <div className="auth-options"><label><input type="checkbox" /> Remember me</label><Link href="/forgot-password">Forgot password?</Link></div>}
          <button className="button primary full" type="submit">{copy.action}</button>
        </form>
        {mode === "login" && <p className="auth-switch">New to VaultSpace? <Link href="/register">Create an account</Link></p>}
        {mode === "register" && <p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p>}
        {(mode === "forgot" || mode === "reset" || mode === "verify") && <p className="auth-switch"><Link href="/login">Back to login</Link></p>}
      </section>
    </main>
  );
}
