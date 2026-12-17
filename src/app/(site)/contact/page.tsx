import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { PageHero } from "@/components/site/PageHero";
import { R, SectionHead } from "@/components/site/Section";
import { SocialLinks } from "@/components/site/Social";
import { CONTACT, whatsappLink } from "@/site/config";
import { FAQ, QUI_PEUT_ECRIRE } from "@/site/content";

export const metadata: Metadata = {
  title: "Contact et participation",
  description:
    "Écrivez à Forge Afri'K, venez à une réunion du dimanche à Pointe-Noire ou rejoignez le programme comme ambassadeur, bénévole ou partenaire.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact et participation" title="Écrivez-nous, venez nous voir.">
        <p>{QUI_PEUT_ECRIRE}</p>
      </PageHero>

      <section className="s-section !pt-4">
        <div className="s-wrap grid items-start gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
          <R>
            <aside className="s-card s-dark on-dark grid gap-5 !border-[#1b3409]">
              <div>
                <p className="s-eyebrow mb-2">Porteuse du programme</p>
                <p className="s-title text-2xl">{CONTACT.porteuse}</p>
                <p className="opacity-85">Architecte</p>
              </div>
              <ul className="grid gap-3.5">
                <li className="flex gap-3">
                  <Phone aria-hidden className="mt-1 size-5 shrink-0" />
                  <span className="grid">
                    {CONTACT.telephones.map((t) => (
                      <a
                        key={t.tel}
                        href={`tel:${t.tel}`}
                        className="font-bold whitespace-nowrap hover:underline"
                      >
                        {t.label}
                      </a>
                    ))}
                  </span>
                </li>
                <li className="flex gap-3">
                  <MessageCircle aria-hidden className="mt-1 size-5 shrink-0" />
                  <a
                    href={whatsappLink("Bonjour, je vous écris depuis le site Forge Afri'K.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Écrire sur WhatsApp
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail aria-hidden className="mt-1 size-5 shrink-0" />
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="text-[0.95rem] font-bold [overflow-wrap:anywhere] hover:underline"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <MapPin aria-hidden className="mt-1 size-5 shrink-0" />
                  <span>{CONTACT.reunions}</span>
                </li>
              </ul>
              <div>
                <p className="s-eyebrow mb-3">Suivez-nous</p>
                <SocialLinks tone="dark" />
              </div>
            </aside>
          </R>

          <R d={1}>
            <div id="formulaire" className="scroll-mt-24">
              <h2 className="s-title s-h2 mb-6">Votre message</h2>
              <ContactForm />
            </div>
          </R>
        </div>
      </section>

      <section className="s-section s-white">
        <div className="s-wrap grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHead eyebrow="Questions fréquentes" title="Vos questions, nos réponses." />
          <R>
            <div>
              {FAQ.map((f) => (
                <details key={f.q} className="s-faq">
                  <summary>
                    {f.q}
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      aria-hidden
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </summary>
                  <p>{f.r}</p>
                </details>
              ))}
            </div>
          </R>
        </div>
      </section>
    </>
  );
}
