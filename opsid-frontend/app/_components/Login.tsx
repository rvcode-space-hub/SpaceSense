"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Layers,
  Wrench,
  Zap,
  ClipboardCheck,
} from "lucide-react";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const features = [
    { name: "Operations", icon: ClipboardCheck },
    { name: "Inventory", icon: Layers },
    { name: "Maintenance", icon: Wrench },
    { name: "Energy", icon: Zap },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#edf3ff] via-[#f7faff] to-white flex items-center justify-center p-4">
      <div className="w-full max-w-[1300px] min-h-[780px] overflow-hidden rounded-[46px] bg-white shadow-[0_35px_80px_rgba(15,23,42,0.15)] grid lg:grid-cols-2">

        {/* LEFT PANEL */}
        <section className="relative hidden lg:flex flex-col justify-between overflow-hidden p-8 text-white">
          <div className="absolute inset-0">
            <Image
              src="/images/spacenest-office-llp.png"
              alt="Workspace"
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-b from-[#051733]/50 via-[#062554]/20 to-[#04152f]/90" />
          </div>

          {/* Logo */}
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 font-bold text-white shadow-lg">
                S
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  SpaceNest
                </h2>
                <p className="text-cyan-300 font-semibold">
                  OpsIQ
                </p>
              </div>
            </div>

            <div className="mt-16 max-w-lg">
              <h1 className="text-5xl font-bold leading-tight">
                Operate, Maintain
                <br />
                & Optimize Your{" "}
                <span className="text-cyan-400">
                  Workspace
                </span>
              </h1>

              <p className="mt-6 text-lg leading-8 text-blue-100">
                A unified operations platform for facilities,
                inventory, maintenance, energy and client
                experience.
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="relative z-10 grid grid-cols-4 gap-4">
            {features.map((item) => (
              <div
                key={item.name}
                className="
                  group
                  flex
                  flex-col
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/20
                  bg-white/10
                  p-4
                  text-center
                  backdrop-blur-xl
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-white/15
                "
              >
                <item.icon size={26} />
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* RIGHT PANEL */}
        <section className="relative flex items-center justify-center bg-[#f8fafc] px-8 py-6">

          {/* Decorative Shape */}
          <div className="absolute left-0 top-0 h-full w-24 bg-[#dbeafe] rounded-r-[100px]" />

          <div className="relative z-10 w-full max-w-md rounded-[32px] bg-white p-10 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">

            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 text-white font-bold shadow-lg">
                  S
                </div>

                <div>
                  <h2 className="text-xl font-bold text-[#101f40]">
                    SpaceNest
                  </h2>
                  <p className="font-semibold text-blue-600">
                    OpsIQ
                  </p>
                </div>
              </div>
            </div>

            {/* Heading */}
            <div className="mb-8 text-center">
              <h1 className="text-[38px] font-extrabold tracking-tight text-[#101f40]">
                Welcome Back 👋
              </h1>

              <p className="mt-3 text-[15px] leading-6 text-slate-500">
                Sign in to access your SpaceNest OpsIQ account
              </p>
            </div>

            {/* Form */}
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172748]">
                  Email or Username
                </label>

                <div
                  className="
                    group
                    flex
                    items-center
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    shadow-sm
                    transition-all
                    duration-300
                    focus-within:border-blue-600
                    focus-within:ring-4
                    focus-within:ring-blue-100
                  "
                >
                  <Mail
                    size={20}
                    className="text-slate-400 group-focus-within:text-blue-600"
                  />

                  <input
                    type="text"
                    placeholder="Enter your email"
                    className="h-14 w-full bg-transparent px-3 text-sm outline-none"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#172748]">
                  Password
                </label>

                <div
                  className="
                    group
                    flex
                    items-center
                    rounded-xl
                    border
                    border-slate-200
                    bg-white
                    px-4
                    shadow-sm
                    transition-all
                    duration-300
                    focus-within:border-blue-600
                    focus-within:ring-4
                    focus-within:ring-blue-100
                  "
                >
                  <Lock
                    size={20}
                    className="text-slate-400 group-focus-within:text-blue-600"
                  />

                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="h-14 w-full bg-transparent px-3 text-sm outline-none"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="text-slate-500 hover:text-blue-600"
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                    className="h-4 w-4 rounded accent-blue-600"
                  />
                  Remember me
                </label>

                <a
                  href="/forgot-password"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="
                  group
                  flex
                  h-14
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-[#1556ff]
                  font-semibold
                  text-white
                  shadow-lg
                  shadow-blue-200
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:bg-[#0f4cf0]
                "
              >
                Sign In

                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />
              <span className="text-sm text-slate-500">
                Or continue with
              </span>
              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* Social Login */}
            <div className="space-y-3">
              <button
                className="
                  flex
                  h-14
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:bg-slate-50
                  hover:shadow-md
                "
              >
                <span className="text-xl font-bold text-red-500">
                  G
                </span>
                Continue with Google
              </button>

              <button
                className="
                  flex
                  h-14
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  border
                  border-slate-200
                  bg-white
                  shadow-sm
                  transition-all
                  duration-300
                  hover:bg-slate-50
                  hover:shadow-md
                "
              >
                <span className="text-xl font-bold text-blue-600">
                  ▦
                </span>
                Continue with Microsoft
              </button>
            </div>

            {/* Footer */}
            <div className="mt-8 text-center text-sm text-slate-600">
              New to SpaceNest OpsIQ?{" "}
              <a
                href="/request-access"
                className="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
              >
                Request Access
              </a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}