"use client";

import { useState } from "react";
import Link from "next/link";
import Icon from "@/components/Icon";

/**
 * Netlify registers forms by parsing static HTML at deploy time, and a form
 * that only exists in a React component is never seen. So the real form
 * definition lives in public/__forms.html and this page posts to it. The field
 * names must match that file.
 *
 * No email address appears anywhere on the site: submissions land in the
 * Netlify dashboard under Forms. That is deliberate — a published address gets
 * scraped within days.
 */
export default function ContactPage() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");

    const data = new FormData(e.currentTarget);
    data.set("form-name", "contact");

    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      if (!res.ok) throw new Error(`The server returned ${res.status}.`);
      setState("sent");
    } catch (err) {
      // Say what actually went wrong rather than a generic failure, so a real
      // problem is distinguishable from a typo in an email address.
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="page-bg min-h-screen">
      <nav className="navbar sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center text-white text-base font-bold">
              ✦
            </div>
            <span className="text-lg font-bold text-gray-900">
              AI<span className="gradient-text">Hub</span>
            </span>
          </Link>
          <span className="text-gray-300">/</span>
          <span className="text-sm text-gray-500">Contact</span>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Contact us</h1>
        <p className="text-gray-600 mb-8 max-w-xl">
          Questions about a tool, a problem with the site, a correction to something we have
          written, or a partnership enquiry — send it here and we will read it. We aim to reply
          within a few working days.
        </p>

        {state === "sent" ? (
          <div className="card rounded-2xl p-8 border border-green-200 bg-green-50">
            <div className="flex items-start gap-3">
              <span className="text-green-600 mt-0.5">
                <Icon name="CheckCircle2" size={24} />
              </span>
              <div>
                <h2 className="font-bold text-green-900 mb-1">Message sent</h2>
                <p className="text-sm text-green-800">
                  Thanks — we have got it and will come back to you at the address you gave.
                </p>
                <Link href="/" className="inline-block mt-4 text-sm font-semibold text-green-800 underline">
                  Back to the tools
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card rounded-2xl p-6 border border-gray-100 space-y-4">
            {/* Honeypot: a real person never fills this in, a bot usually does. */}
            <p className="hidden">
              <label>
                Leave this field empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {state === "error" && (
              <p className="text-sm text-red-600">
                The message did not send. {error} Please try again in a moment.
              </p>
            )}

            <button
              type="submit"
              disabled={state === "sending"}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>
        )}

        <p className="text-xs text-gray-400 mt-6">
          We use what you send only to reply to you. See our{" "}
          <Link href="/privacy" className="underline hover:text-indigo-600">privacy policy</Link>.
        </p>
      </main>
    </div>
  );
}
