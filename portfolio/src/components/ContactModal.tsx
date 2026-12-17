import React, { useEffect, useState } from "react";
import { CheckCircle2, Send, X } from "lucide-react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  accessKey: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  accessKey = "f61919404828236effd2c703f132634397c4dcb5d74dccbf908d4e4e6df53d4e",
}) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck) return;

    setStatus("sending");
    try {
      const [protonRes, zohoRes] = await Promise.all([
        // 1. Deliver to proton mail
        fetch("https://formsubmit.app/f/nqnayyyjz3", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _gotcha: "",
          }),
        }),

        // 2. Deliver to Zoho mail
        fetch("https://formsubmit.app/f/x59krwcjg2", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _gotcha: "",
          }),
        }),
      ]);

      if (protonRes.ok && zohoRes.ok) {
        setStatus("sent");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const resetAndClose = () => {
    setStatus("idle");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/50 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-stone-200 bg-[#fbf9f5] p-6 shadow-xl sm:p-8"
      >
        {/* Header */}
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="block text-xs font-bold tracking-[0.14em] text-amber-700 uppercase">
              Direct Message
            </span>
            <h2
              id="contact-modal-title"
              className="mt-1 font-serif text-2xl font-normal text-stone-900"
            >
              Get in touch
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-900">
              Let me know what your thoughts are on my writing, or order a book!
              I'd be keen for a chat!
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close contact form"
            className="cursor-pointer rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-200/60 hover:text-stone-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {status === "sent" ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-amber-700" />
            <h3 className="mt-3 font-serif text-xl text-stone-900">
              Message sent
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
              Thank you for reaching out. Your note has been forwarded directly
              to Thomas.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-6 cursor-pointer rounded-md bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Hidden Honeypot for Spam Bots */}
            <input
              type="checkbox"
              name="botcheck"
              checked={botcheck}
              onChange={(e) => setBotcheck(e.target.checked)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-bold tracking-wider text-stone-700 uppercase"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-xs font-bold tracking-wider text-stone-700 uppercase"
              >
                Your Email <br />
                <span className="font-normal tracking-normal text-stone-500 normal-case">
                  ( your email address is not stored anywhere and remains
                  confidential )
                </span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-bold tracking-wider text-stone-700 uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Thoughts on the novel, inquiries, or just saying hello..."
                className="w-full resize-none rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
              />
            </div>

            {status === "error" && (
              <p className="text-xs text-red-700">
                Something went wrong sending your message. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-stone-900 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {status === "sending"
                ? "Sending, this may take a moment..."
                : "Send Message"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
