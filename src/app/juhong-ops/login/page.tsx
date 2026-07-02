"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions/auth";
import { company } from "@/lib/company";

const initialState: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <main className="grid min-h-screen bg-slate-950 px-4 py-10 text-white lg:grid-cols-[1fr_440px] lg:px-0 lg:py-0">
      <section className="hidden min-h-screen flex-col justify-between border-r border-white/10 bg-slate-950 p-10 lg:flex">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500 text-sm font-bold text-slate-950">
              JH
            </span>
            <div>
              <p className="text-lg font-semibold">{company.shortName} Console</p>
              <p className="text-sm text-slate-400">Website operations workspace</p>
            </div>
          </div>
          <div className="mt-24 max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-yellow-400">
              Private access
            </p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight">
              Manage products, content, and buyer inquiries from one focused workspace.
            </h1>
            <p className="mt-5 text-base leading-7 text-slate-400">
              This area is separated from the public website and designed for daily
              operations work.
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-500">{company.legalName}</p>
      </section>
      <section className="flex min-h-[calc(100vh-5rem)] items-center justify-center lg:min-h-screen">
        <div className="w-full max-w-sm rounded-xl border border-white/10 bg-white p-6 text-slate-900 shadow-2xl">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Operations login
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-950">
              Sign in
            </h1>
          </div>
        <form action={formAction} className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/20"
            />
          </div>
          {state.error ? (
            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
              {state.error}
            </p>
          ) : null}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-md bg-slate-950 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {pending ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
      </section>
    </main>
  );
}
