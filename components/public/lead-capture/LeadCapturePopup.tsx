"use client";

import { usePathname } from "next/navigation";
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import type { LeadCaptureStatus } from "@/types";
import { submitPublicForm } from "@/lib/form-submit";
import { LeadCaptureFeatures } from "./LeadCaptureFeatures";
import { LeadCaptureForm } from "./LeadCaptureForm";

const POPUP_VERSION = "brand-audit-v2";
const STORAGE_KEY = "hm_lead_popup_last_shown_" + POPUP_VERSION;
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const excludedRoutes = ["/contact", "/get-a-quote", "/book-a-call"];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LeadCapturePopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [social, setSocial] = useState("");
  const [status, setLeadCaptureStatus] = useState<LeadCaptureStatus>("idle");
  const [error, setError] = useState("");
  const emailRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const submissionIdRef = useRef("");

  const isExcludedRoute = Boolean(
    pathname && excludedRoutes.includes(pathname)
  );

  useEffect(() => {
    if (isExcludedRoute) return;

    let triggered = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    function cleanup() {
      if (timer) globalThis.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    }

    function wasShownRecently(): boolean {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const ts = Number(raw);
        return Number.isFinite(ts) && Date.now() - ts < SEVEN_DAYS_MS;
      } catch {
        return false;
      }
    }

    function trigger() {
      if (triggered) return;
      triggered = true;
      cleanup();
      if (wasShownRecently()) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        // ignore storage errors
      }
      setOpen(true);
    }

    function handleScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      if (window.scrollY / docHeight >= 0.5) {
        trigger();
      }
    }

    timer = globalThis.setTimeout(trigger, 20000);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return cleanup;
  }, [isExcludedRoute, pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    emailRef.current?.focus();

    function handleKeydown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") close();
    }

    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeydown);
      if (closeTimerRef.current) globalThis.clearTimeout(closeTimerRef.current);
    };
  }, [open]);

  function close() {
    setOpen(false);
  }

  function handleTab(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !modalRef.current) return;
    const focusable = Array.from(
      modalRef.current.querySelectorAll<HTMLElement>(
        "button:not([disabled]), input:not([disabled])"
      )
    );
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const cleanEmail = email.trim().toLowerCase();
    if (!emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLeadCaptureStatus("loading");
    try {
      if (!submissionIdRef.current) {
        submissionIdRef.current =
          globalThis.crypto?.randomUUID?.() ||
          Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
      }
      await submitPublicForm({
        formName: "lead_capture_popup",
        payload: {
          email: cleanEmail,
          name: name.trim(),
          website: website.trim(),
          social: social.trim(),
          source: "popup",
          submissionId: submissionIdRef.current,
        },
        emailSubject: `Free Brand Audit Request - ${name.trim() || cleanEmail}`,
        emailFields: [
          { label: "Form", value: "Lead Capture Popup (Free Audit)" },
          { label: "Name", value: name.trim() },
          { label: "Email", value: cleanEmail },
          { label: "Website", value: website.trim() },
          { label: "Social", value: social.trim() },
        ],
      });

      setLeadCaptureStatus("success");
      setName("");
      setEmail("");
      setWebsite("");
      setSocial("");
      submissionIdRef.current = "";
      closeTimerRef.current = globalThis.setTimeout(close, 2500);
    } catch (submitError) {
      setLeadCaptureStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Please try again."
      );
    }
  }

  if (!open) return null;

  return (
    <div
      data-popup-version={POPUP_VERSION}
      className="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-black/70 sm:items-center sm:px-5 sm:py-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-capture-title"
        onKeyDown={handleTab}
        className="relative max-h-[90dvh] w-full max-w-[720px] overflow-y-auto rounded-t-2xl border border-white/10 bg-[#121212] p-5 text-white shadow-2xl sm:my-auto sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl sm:p-6"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close popup"
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-white/5 text-lg leading-none text-white/70 transition hover:border-brand hover:text-brand"
        >
          x
        </button>

        <div className="grid gap-6 md:grid-cols-[0.92fr_1fr] md:items-center">
          <LeadCaptureFeatures />
          <div className="min-w-0 md:pl-2">
            <LeadCaptureForm
              status={status}
              name={name}
              email={email}
              website={website}
              social={social}
              error={error}
              emailRef={emailRef}
              setName={setName}
              setEmail={setEmail}
              setWebsite={setWebsite}
              setSocial={setSocial}
              onSubmit={submit}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
