"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { CONTACT, mailtoLink, whatsappLink } from "@/site/config";
import { INTERETS, PROFILS } from "@/site/content";

/** Écrit le message à envoyer à partir des champs du formulaire. */
export function buildMessage(data: FormData): { subject: string; body: string } {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const profil = PROFILS.find((p) => p.value === get("profil"))?.label;
  const interets = data
    .getAll("interet")
    .map((v) => INTERETS.find((i) => i.value === v)?.label)
    .filter(Boolean);
  const lines = [
    "Bonjour, je vous écris depuis le site Forge Afri'K.",
    "",
    `Nom : ${get("nom")}`,
    get("organisation") && `Organisation : ${get("organisation")}`,
    `Téléphone ou e-mail : ${get("contact")}`,
    profil && `Je suis : ${profil}`,
    interets.length > 0 && `Je suis intéressé(e) par : ${interets.join(", ")}`,
    "",
    get("message"),
  ].filter((l) => l !== false && l !== undefined && l !== null) as string[];
  return {
    subject: `Message depuis le site Forge Afri'K — ${get("nom")}`,
    body: lines.join("\n"),
  };
}

function Form({ initial }: { initial: string[] }) {
  const [sent, setSent] = useState<null | "whatsapp" | "mail">(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const { subject, body } = buildMessage(new FormData(e.currentTarget));
    if (submitter?.value === "mail") {
      window.location.href = mailtoLink(subject, body);
      setSent("mail");
    } else {
      window.open(whatsappLink(body), "_blank", "noopener,noreferrer");
      setSent("whatsapp");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5" aria-describedby="form-aide">
      <p id="form-aide" className="s-muted text-[0.95rem]">
        Ce formulaire prépare votre message. Vous choisissez ensuite de l&apos;envoyer par WhatsApp
        ou par e-mail : rien n&apos;est enregistré sur le site.
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="s-field">
          <label htmlFor="nom">Nom</label>
          <input id="nom" name="nom" className="s-input" required autoComplete="name" />
        </div>
        <div className="s-field">
          <label htmlFor="organisation">
            Organisation <span className="s-muted font-normal">(facultatif)</span>
          </label>
          <input
            id="organisation"
            name="organisation"
            className="s-input"
            autoComplete="organization"
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="s-field">
          <label htmlFor="contact">Téléphone ou e-mail</label>
          <input id="contact" name="contact" className="s-input" required autoComplete="email" />
        </div>
        <div className="s-field">
          <label htmlFor="profil">Vous êtes</label>
          <select id="profil" name="profil" className="s-input" defaultValue="">
            <option value="">Choisir…</option>
            {PROFILS.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <fieldset className="grid gap-3">
        <legend className="s-legend mb-1">Je suis intéressé(e) par</legend>
        <div className="flex flex-wrap gap-2.5">
          {INTERETS.map((i) => (
            <label key={i.value} className="s-chip">
              <input
                type="checkbox"
                name="interet"
                value={i.value}
                defaultChecked={initial.includes(i.value)}
              />
              <span>{i.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="s-field">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" className="s-input" required />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="whatsapp" className="s-btn s-btn-primary">
          <MessageCircle aria-hidden className="size-5" /> Envoyer par WhatsApp
        </button>
        <button type="submit" value="mail" className="s-btn s-btn-ghost">
          <Mail aria-hidden className="size-5" /> Envoyer par e-mail
        </button>
      </div>
      <p role="status" className="min-h-6 font-semibold">
        {sent === "whatsapp" && "WhatsApp s'ouvre avec votre message : appuyez sur « Envoyer »."}
        {sent === "mail" && `Votre messagerie s'ouvre avec votre message pour ${CONTACT.email}.`}
      </p>
    </form>
  );
}

/** Lit « ?interet=… » dans l'adresse pour cocher d'avance la bonne case. */
function WithParams() {
  const params = useSearchParams();
  return <Form key={params.getAll("interet").join(",")} initial={params.getAll("interet")} />;
}

export function ContactForm() {
  return (
    <Suspense fallback={<Form initial={[]} />}>
      <WithParams />
    </Suspense>
  );
}
