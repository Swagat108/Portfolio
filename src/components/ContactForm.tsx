"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, MessageSquare, User } from "lucide-react";
import { portfolio } from "@/data/portfolio";

const MAX_MESSAGE_LENGTH = 500;

type FormStatus = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        error?: string;
      } | null;

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(
          data?.error ?? "Could not send your message right now."
        );
        return;
      }

      setName("");
      setEmail("");
      setMessage("");
      setStatus("sent");
    } catch {
      setStatus("error");
      setErrorMessage("Could not send your message right now.");
    }
  }

  const isSending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[20px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
    >
      <div className="flex items-center gap-4">
        <h3 className="shrink-0 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-[var(--accent-text)]">
          Send a message
        </h3>
        <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="contact-name"
            className="flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text)]"
          >
            <User className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
            <span>Name</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            disabled={isSending}
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (status === "sent" || status === "error") setStatus("idle");
            }}
            placeholder="Your name"
            className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text)]"
          >
            <Mail className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
            <span>Email</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            disabled={isSending}
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "sent" || status === "error") setStatus("idle");
            }}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] text-[var(--text)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] disabled:opacity-60"
          />
        </div>

        <div>
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="contact-message"
              className="flex items-center gap-2 font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--text)]"
            >
              <MessageSquare
                className="h-3.5 w-3.5 text-[var(--muted)]"
                aria-hidden="true"
              />
              <span>Message</span>
            </label>
            <span
              aria-live="polite"
              className="font-heading text-[11px] font-semibold tabular-nums text-[var(--muted)]"
            >
              {message.length}/{MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            id="contact-message"
            name="message"
            required
            disabled={isSending}
            rows={4}
            maxLength={MAX_MESSAGE_LENGTH}
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
              if (status === "sent" || status === "error") setStatus("idle");
            }}
            placeholder="Tell me about your project, idea, or just say hi..."
            className="mt-2 w-full resize-y rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-[15px] leading-relaxed text-[var(--text)] placeholder:text-[var(--muted)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={isSending}
          className="btn-interactive inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.08em] text-[#121211] hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          <span>{isSending ? "Sending..." : "Send message"}</span>
          {!isSending && (
            <ArrowUpRight className="btn-arrow h-4 w-4" aria-hidden="true" />
          )}
        </button>

        {status === "sent" && (
          <p
            role="status"
            className="text-center text-sm font-medium text-[var(--text)]"
          >
            Message sent
          </p>
        )}

        {status === "error" && (
          <p
            role="alert"
            className="text-center text-sm text-[var(--accent-text)]"
          >
            {errorMessage} Please email me directly at{" "}
            <a
              href={`mailto:${portfolio.contact.email}`}
              className="underline underline-offset-4"
            >
              {portfolio.contact.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
