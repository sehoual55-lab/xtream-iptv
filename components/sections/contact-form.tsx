"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { buildWhatsAppLink } from "@/config/site.config";
import type { Dict } from "@/lib/i18n/dictionaries/tr";

type T = Dict["contactForm"];

export function ContactForm({ t, action = "/kontakt" }: { t: T; action?: string }) {
  const [name, setName] = useState("");
  const [topic, setTopic] = useState(t.topics[0]);
  const [message, setMessage] = useState("");

  const composed = t.composed
    .replace("{name}", name || t.nameFallback)
    .replace("{topic}", topic)
    .replace("{message}", message);

  return (
    <form
      action={action}
      method="get"
      aria-label={t.aria}
      toolname="contact_support"
      tooldescription={t.toolDescription}
      onSubmit={(e) => {
        e.preventDefault();
        window.open(buildWhatsAppLink(composed), "_blank", "noopener,noreferrer");
      }}
      className="hud rounded-3xl p-7 md:p-8"
    >
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-silver">
            {t.name}
          </label>
          <input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.namePlaceholder}
            className="w-full rounded-xl border border-white/10 bg-charcoal-900/60 px-4 py-3 text-white placeholder:text-silver-500 focus:border-orange/50 focus:outline-none focus:ring-1 focus:ring-orange/30"
          />
        </div>

        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-silver">
            {t.topic}
          </label>
          <select
            id="topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-charcoal-900/60 px-4 py-3 text-white focus:border-orange/50 focus:outline-none focus:ring-1 focus:ring-orange/30"
          >
            {t.topics.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-silver">
            {t.message}
          </label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            placeholder={t.messagePlaceholder}
            className="w-full resize-none rounded-xl border border-white/10 bg-charcoal-900/60 px-4 py-3 text-white placeholder:text-silver-500 focus:border-orange/50 focus:outline-none focus:ring-1 focus:ring-orange/30"
          />
        </div>

        <button type="submit" className="btn-emerald w-full">
          <Send className="h-4 w-4" /> {t.send}
        </button>
        <p className="text-center text-xs text-silver-500">{t.note}</p>
      </div>
    </form>
  );
}
