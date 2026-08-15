"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Key, User, ArrowRight } from "lucide-react";

export default function DoctorLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    // Parse URL params for errors passed during layout redirect
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const err = params.get("error");
      if (err) setError(err);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Authentication failed");
      }

      if (data.user.role !== "dentist" && data.user.role !== "owner") {
        throw new Error("Access restricted to medical doctors and owners");
      }

      router.refresh();
      router.push("/doctor");
    } catch (err: any) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-primary flex flex-col items-center justify-center py-12 px-6 sm:px-8 font-sans select-none relative">
      
      {/* Decorative grids */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
        backgroundImage: `radial-gradient(circle, #FAF9F6 1px, transparent 1px)`,
        backgroundSize: "24px 24px"
      }} />

      {/* Login Card */}
      <div className="w-full max-w-md relative z-10">
        
        {/* Logo and branding */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 mx-auto flex items-center justify-center rounded-full bg-brand-accent text-brand-ivory font-display font-semibold text-xl mb-3 shadow-md border border-brand-muted/20">
            A
          </div>
          <h1 className="font-sans font-black tracking-widest text-brand-ivory text-xl">
            AURORA DENTAL
          </h1>
          <p className="text-xs text-brand-gold font-bold tracking-widest uppercase mt-1">
            Doctor Portal Login
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-brand-secondary/30 border border-brand-muted/15 rounded-3xl p-8 shadow-xl backdrop-blur-md">
          {error && (
            <div className="mb-6 p-4 bg-red-950/40 border border-red-900/40 rounded-xl text-red-300 text-xs font-semibold">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Input */}
            <div>
              <label htmlFor="username" className="block text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-2">
                Doctor Identifier
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-ivory/40">
                  <User className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  id="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. dentist"
                  className="w-full bg-brand-primary/50 border border-brand-muted/20 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl pl-10 pr-4 py-3 text-sm text-brand-ivory placeholder:text-brand-ivory/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-[10px] font-bold text-brand-gold tracking-widest uppercase mb-2">
                Security Key
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-brand-ivory/40">
                  <Key className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  id="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="e.g. dentist123"
                  className="w-full bg-brand-primary/50 border border-brand-muted/20 focus:border-brand-accent focus:ring-1 focus:ring-brand-accent rounded-xl pl-10 pr-4 py-3 text-sm text-brand-ivory placeholder:text-brand-ivory/30 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-brand-accent hover:bg-brand-accent-hover disabled:bg-brand-accent/50 text-brand-ivory text-sm font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center space-x-2 focus:outline-none cursor-pointer"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-brand-ivory border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 stroke-[2]" />
                  <span>Access Doctor Terminal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Test Help box */}
          <div className="mt-8 border-t border-brand-muted/10 pt-4 text-center">
            <span className="block text-[9px] font-bold text-brand-gold tracking-wider uppercase mb-2">
              DOCTOR CREDENTIAL PRESETS
            </span>
            <div className="flex flex-col space-y-1 text-[10px] text-brand-ivory/60 font-mono">
              <div>
                <span className="text-brand-ivory font-bold">Dr. Harris:</span> drharris / harris123
              </div>
              <div>
                <span className="text-brand-ivory font-bold">Dr. Thompson:</span> dentist / dentist123
              </div>
              <div>
                <span className="text-brand-ivory font-bold">Dr. Chen:</span> drchen / chen123
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
