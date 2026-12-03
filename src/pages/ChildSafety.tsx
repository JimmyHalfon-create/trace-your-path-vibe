import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail } from "lucide-react";
import { isFrench, CONTACT_EMAIL } from "@/lib/i18n";

const copies = {
  fr: {
    title: "Normes liées à la sécurité des enfants",
    back: "Retour",
    updated: "Dernière mise à jour : 3 décembre 2026",
    intro:
      "TraceOn applique une tolérance zéro envers toute forme d'exploitation d'enfants et d'abus sexuels sur mineurs (CSAE), ainsi qu'envers tout matériel d'abus sexuel sur mineurs (CSAM). Ces normes s'appliquent à l'ensemble des contenus déposés dans l'application TraceOn (textes, vocaux et dessins).",
    sections: [
      {
        h: "Accès réservé aux personnes majeures (18+)",
        p: "TraceOn est strictement réservé aux utilisateurs âgés de 18 ans et plus. L'utilisation de la carte et le dépôt de traces exigent l'acceptation préalable de nos règles d'utilisation confirmant cette limite d'âge et l'interdiction absolue de tout contenu illégal ou portant atteinte aux mineurs.",
      },
      {
        h: "Tolérance zéro contre les contenus CSAE / CSAM",
        p: "Tout contenu faisant la promotion, facilitant, sollicitant ou représentant l'exploitation sexuelle ou les abus sexuels sur mineurs est strictement interdit. Cela inclut les textes, les enregistrements vocaux, les dessins et tout lien ou tentative de contact inapproprié.",
      },
      {
        h: "Signalement dans l'application et retrait immédiat",
        p: "Chaque trace affichée dans TraceOn peut être signalée directement depuis l'application : touchez la fiche pour la retourner puis sélectionnez « Signaler ». Dès le premier signalement, la trace est immédiatement suspendue et rendue inaccessible à tous les utilisateurs. Les utilisateurs peuvent également masquer une trace ou bloquer son auteur instantanément.",
      },
      {
        h: "Modération et sanctions",
        p: "Un filtrage automatique analyse les textes et les transcriptions avant ou après publication, complété par une modération humaine sous 24 heures. Tout contenu enfreignant ces normes est définitivement supprimé et l'empreinte d'appareil de son auteur est exclue afin d'empêcher tout nouveau dépôt.",
      },
      {
        h: "Conformité légale et signalement aux autorités",
        p: "TraceOn respecte toutes les lois applicables relatives à la protection et à la sécurité des mineurs. En cas de détection ou de signalement avéré de contenu CSAM ou d'exploitation d'un mineur, nous conservons les éléments techniques disponibles et effectuons un signalement auprès des autorités régionales et nationales compétentes (telles que PHAROS en France et le NCMEC le cas échéant).",
      },
      {
        h: "Point de contact dédié à la sécurité des enfants",
        p: "Pour signaler un contenu ou poser toute question relative à nos pratiques de prévention et de conformité en matière de sécurité des enfants, contactez notre responsable dédié à l'adresse ci-dessous. Nous traitons ces demandes en priorité sous 24 heures.",
      },
    ],
    contactLabel: "Contacter le responsable sécurité",
    privacy: "Politique de confidentialité",
    support: "Assistance",
  },
  en: {
    title: "Child Safety Standards",
    back: "Back",
    updated: "Last updated: December 3, 2026",
    intro:
      "TraceOn maintains a strict zero-tolerance policy against Child Sexual Abuse and Exploitation (CSAE) and Child Sexual Abuse Material (CSAM). These standards apply to all user-generated content posted on TraceOn (text messages, voice recordings, and drawings).",
    sections: [
      {
        h: "Adults-only service (18+)",
        p: "TraceOn is strictly restricted to users aged 18 and over. Before using the map or posting traces, users must accept our terms of use confirming they meet the minimum age requirement and agreeing to the strict prohibition of any illegal content or content harmful to minors.",
      },
      {
        h: "Zero tolerance for CSAE and CSAM",
        p: "Any content that promotes, facilitates, solicits, or depicts child sexual abuse or exploitation is strictly prohibited. This applies to all texts, voice messages, drawn tags, and any inappropriate solicitation or reference.",
      },
      {
        h: "In-app reporting and immediate removal",
        p: "Users can report any child safety concern directly inside TraceOn: tap a trace card to flip it and select “Report”. On the first report, the trace is immediately suspended and hidden from all users. Users can also instantly hide a trace or block its author.",
      },
      {
        h: "Moderation and enforcement",
        p: "Automated filtering checks text and voice transcripts, supported by human review within 24 hours. Any content violating these standards is permanently deleted and the author's device fingerprint is banned to prevent further submissions.",
      },
      {
        h: "Legal compliance and reporting to authorities",
        p: "TraceOn complies with all applicable child safety laws. When confirmed CSAM or child exploitation is detected or reported, we preserve available technical evidence and report the incident to the relevant regional and national authorities (including PHAROS in France and NCMEC where applicable).",
      },
      {
        h: "Child Safety Point of Contact",
        p: "To report a child safety concern or inquire about our CSAE prevention practices and compliance, please contact our designated Child Safety representative below. All child safety inquiries are prioritized and addressed within 24 hours.",
      },
    ],
    contactLabel: "Contact Child Safety team",
    privacy: "Privacy Policy",
    support: "Support",
  },
} as const;

type Lang = keyof typeof copies;

const ChildSafety = () => {
  const [lang, setLang] = useState<Lang>(isFrench ? "fr" : "en");
  const c = copies[lang];

  return (
    <div className="min-h-screen overflow-y-auto bg-background text-foreground">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" />
            {c.back}
          </Link>
          <div className="flex rounded-full border border-border bg-card text-xs font-medium" role="group" aria-label="Language / Langue">
            {(["fr", "en"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`rounded-full px-3 py-1 uppercase transition-colors ${
                  lang === l ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8 flex items-center gap-3">
          <svg viewBox="0 0 100 100" className="h-9 w-9 shrink-0" fill="none" aria-hidden="true">
            <path d="M 81.9 43.4 A 34 34 0 1 1 55.9 21.5" className="stroke-primary" strokeWidth={14} />
            <circle cx={74.2} cy={24.7} r={11.2} className="fill-primary" />
          </svg>
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-primary">{c.title}</h1>
            <p className="text-xs text-muted-foreground">TraceOn · {c.updated}</p>
          </div>
        </div>

        <p className="mb-8 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>

        <div className="space-y-8">
          {c.sections.map((s) => (
            <section key={s.h}>
              <h2 className="mb-2 font-semibold text-foreground">{s.h}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.p}</p>
            </section>
          ))}
        </div>

        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          <Mail className="h-4 w-4" /> {c.contactLabel} — {CONTACT_EMAIL}
        </a>

        <div className="mt-10 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <Link to="/privacy" className="underline">{c.privacy}</Link>
          <Link to="/support" className="underline">{c.support}</Link>
        </div>
      </div>
    </div>
  );
};

export default ChildSafety;