import { SITE, type Go } from './data';
import { useI18n } from './i18n';
import { Button, PageHero, Reveal } from './ui';

type Doc = { eyebrow: string; title: string; updated: string; sections: { h: string; p: string[] }[] };

const PRIVACY: Record<'en' | 'fr', Doc> = {
  en: {
    eyebrow: 'Legal', title: 'Privacy Policy', updated: 'Last updated: December 10, 2026',
    sections: [
      { h: 'Who we are', p: ['TechPro Industries Inc. (“TechPro”, “we”, “us”) is a machining and fabrication company located at ' + SITE.address + '. This policy explains how we handle personal information collected through this website, in line with Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA).'] },
      { h: 'Information we collect', p: ['When you use our contact form we collect the details you choose to provide: your name, email address, postal address, message and any file you attach. We do not collect payment information on this website.', 'Like most websites, basic technical data (such as browser type and pages visited) may be recorded through standard server logs and, if enabled, privacy-conscious analytics.'] },
      { h: 'How we use it', p: ['We use your information only to respond to your enquiry, prepare quotes, and manage our business relationship with you. We do not sell your personal information.'] },
      { h: 'Sharing and storage', p: ['Messages submitted through the contact form are delivered to our team by email through a third-party form-delivery service. Our website may also load fonts, maps and analytics from reputable providers, which may process technical data under their own policies. Your information may be stored or processed outside Canada.'] },
      { h: 'Retention and your rights', p: ['We keep enquiry information only as long as needed for the purpose it was collected. You may ask to access, correct or delete your personal information, or withdraw consent, at any time by contacting us.'] },
      { h: 'Contact', p: ['Questions about privacy? Email ' + SITE.email + ' or call ' + SITE.phone + '.'] },
    ],
  },
  fr: {
    eyebrow: 'Mentions légales', title: 'Politique de confidentialité', updated: 'Dernière mise à jour : 10 décembre 2026',
    sections: [
      { h: 'Qui nous sommes', p: ['TechPro Industries Inc. (« TechPro », « nous ») est une entreprise d’usinage et de fabrication située au ' + SITE.address + '. La présente politique explique comment nous traitons les renseignements personnels recueillis par ce site Web, conformément à la Loi sur la protection des renseignements personnels et les documents électroniques (LPRPDE) du Canada.'] },
      { h: 'Renseignements recueillis', p: ['Lorsque vous utilisez notre formulaire de contact, nous recueillons les renseignements que vous choisissez de fournir : nom, adresse courriel, adresse postale, message et tout fichier joint. Nous ne recueillons aucune information de paiement sur ce site.', 'Comme la plupart des sites, des données techniques de base (type de navigateur, pages consultées) peuvent être enregistrées dans les journaux du serveur et, le cas échéant, par des outils d’analyse respectueux de la vie privée.'] },
      { h: 'Utilisation', p: ['Nous utilisons vos renseignements uniquement pour répondre à votre demande, préparer des soumissions et gérer notre relation d’affaires avec vous. Nous ne vendons pas vos renseignements personnels.'] },
      { h: 'Partage et stockage', p: ['Les messages envoyés par le formulaire sont transmis à notre équipe par courriel au moyen d’un service tiers d’acheminement de formulaires. Notre site peut aussi charger des polices, des cartes et des outils d’analyse de fournisseurs reconnus, qui peuvent traiter des données techniques selon leurs propres politiques. Vos renseignements peuvent être stockés ou traités à l’extérieur du Canada.'] },
      { h: 'Conservation et vos droits', p: ['Nous conservons les renseignements liés à une demande seulement le temps nécessaire. Vous pouvez demander d’accéder à vos renseignements personnels, de les corriger ou de les supprimer, ou retirer votre consentement, en tout temps en nous contactant.'] },
      { h: 'Nous joindre', p: ['Des questions sur la confidentialité? Écrivez à ' + SITE.email + ' ou appelez au ' + SITE.phone + '.'] },
    ],
  },
};

const TERMS: Record<'en' | 'fr', Doc> = {
  en: {
    eyebrow: 'Legal', title: 'Terms of Use', updated: 'Last updated: December 10, 2026',
    sections: [
      { h: 'Acceptance', p: ['By accessing this website you agree to these Terms of Use. If you do not agree, please do not use the site.'] },
      { h: 'Information on this site', p: ['The content of this website, including machine specifications, capabilities and images, is provided for general information and may change without notice. It does not constitute an offer or a binding quotation. Please contact us to confirm details for your project.'] },
      { h: 'Intellectual property', p: ['The TechPro name, logo, text, photographs and design are owned by TechPro Industries Inc. or used with permission, and may not be copied or reused without our written consent.'] },
      { h: 'Acceptable use', p: ['You agree not to misuse the website, attempt to disrupt it, or submit unlawful, misleading or malicious content through our forms.'] },
      { h: 'Limitation of liability', p: ['To the fullest extent permitted by law, TechPro is not liable for any loss arising from the use of, or inability to use, this website. Links to third-party sites are provided for convenience; we are not responsible for their content.'] },
      { h: 'Governing law', p: ['These terms are governed by the laws of the Province of Ontario and the federal laws of Canada applicable therein.'] },
      { h: 'Contact', p: ['Questions about these terms? Email ' + SITE.email + ' or call ' + SITE.phone + '.'] },
    ],
  },
  fr: {
    eyebrow: 'Mentions légales', title: 'Conditions d’utilisation', updated: 'Dernière mise à jour : 10 décembre 2026',
    sections: [
      { h: 'Acceptation', p: ['En accédant à ce site Web, vous acceptez les présentes conditions d’utilisation. Si vous n’êtes pas d’accord, veuillez ne pas utiliser le site.'] },
      { h: 'Renseignements sur ce site', p: ['Le contenu de ce site, y compris les spécifications des machines, les capacités et les images, est fourni à titre informatif et peut changer sans préavis. Il ne constitue ni une offre ni une soumission ferme. Veuillez nous contacter pour confirmer les détails de votre projet.'] },
      { h: 'Propriété intellectuelle', p: ['Le nom TechPro, le logo, les textes, les photographies et la conception appartiennent à TechPro Industries Inc. ou sont utilisés avec permission, et ne peuvent être copiés ni réutilisés sans notre consentement écrit.'] },
      { h: 'Utilisation acceptable', p: ['Vous vous engagez à ne pas faire un usage abusif du site, à ne pas tenter de le perturber et à ne pas soumettre de contenu illégal, trompeur ou malveillant par nos formulaires.'] },
      { h: 'Limitation de responsabilité', p: ['Dans toute la mesure permise par la loi, TechPro n’est pas responsable des pertes découlant de l’utilisation ou de l’impossibilité d’utiliser ce site. Les liens vers des sites tiers sont fournis par commodité; nous ne sommes pas responsables de leur contenu.'] },
      { h: 'Droit applicable', p: ['Les présentes conditions sont régies par les lois de la province d’Ontario et les lois fédérales du Canada qui s’y appliquent.'] },
      { h: 'Nous joindre', p: ['Des questions sur ces conditions? Écrivez à ' + SITE.email + ' ou appelez au ' + SITE.phone + '.'] },
    ],
  },
};

export function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const { lang } = useI18n();
  const d = (kind === 'privacy' ? PRIVACY : TERMS)[lang];
  return (
    <>
      <PageHero eyebrow={d.eyebrow} title={d.title} text={d.updated} image="shop2" />
      <section className="bg-mist py-14 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-10 px-6 lg:px-10">
          {d.sections.map((s, k) => (
            <Reveal key={s.h} delay={Math.min(k, 3) * 0.05}>
              <h2 className="font-display text-2xl font-extrabold">{s.h}</h2>
              {s.p.map((p, i) => <p key={i} className="mt-3 text-lg leading-relaxed text-navy/75">{p}</p>)}
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export function NotFound({ go }: { go: Go }) {
  const { t } = useI18n();
  return (
    <section className="relative isolate flex min-h-screen-d items-center overflow-hidden bg-teal-950 px-6 text-white">
      <div className="aurora -z-10"><i /><i /><i /></div>
      <div className="blueprint absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto max-w-3xl text-center">
        <p className="mono text-[11px] uppercase text-brand">404</p>
        <h1 className="mt-4 font-display text-5xl font-extrabold sm:text-7xl">{t('Page not found')}</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{t('The page you are looking for does not exist or has moved.')}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3"><Button onClick={() => go('home')}>{t('Back to Home')}</Button><Button variant="ghost" arrow={false} onClick={() => go('contact')}>{t('Contact Us')}</Button></div>
      </div>
    </section>
  );
}
