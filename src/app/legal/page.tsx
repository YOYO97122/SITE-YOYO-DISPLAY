import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SimplePage } from "@/components/SimplePage";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Legal notice — Mentions légales",
  description: "Mentions légales du site YOYO DISPLAY : éditeur, hébergement, propriété intellectuelle, données personnelles.",
  alternates: { canonical: "/legal" },
};

/**
 * Mentions légales (loi n° 2004-575 du 21 juin 2004, LCEN, art. 6).
 * Éditeur : personne physique publiant à titre non professionnel, qui a choisi
 * l'anonymat prévu à l'art. 6, III, 2 de la LCEN (identité communiquée à l'hébergeur).
 * Si l'activité devient professionnelle (vente, auto-entreprise, société), cette page
 * devra afficher nom, adresse, SIRET et contact de l'éditeur.
 */

const repoUrl = "https://github.com/YOYO97122/SITE-YOYO-DISPLAY";

function H2({ children }: { children: ReactNode }) {
  return <h2 className="pt-6 text-[22px] font-semibold tracking-[-0.01em] text-ink md:text-[24px]">{children}</h2>;
}

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} className="text-accent-strong underline-offset-2 hover:underline" rel="noopener">
      {children}
    </a>
  );
}

export default function Legal() {
  return (
    <SimplePage title="Mentions légales">
      <div lang="fr" className="space-y-5">
        <p className="text-[15px]">Legal notice · Dernière mise à jour : 7 décembre 2026</p>

        <H2>1. Éditeur du site</H2>
        <p>
          Le site <strong className="text-ink">{site.url.replace("https://", "")}</strong>, consacré au logiciel{" "}
          {site.name}, est édité à titre non professionnel par une personne physique.
        </p>
        <p>
          Conformément à l&apos;article 6, III, 2 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans
          l&apos;économie numérique (LCEN), l&apos;éditeur a choisi de ne pas rendre publiques ses coordonnées
          personnelles. Les éléments permettant de l&apos;identifier ont été communiqués à l&apos;hébergeur
          mentionné ci-dessous.
        </p>
        <p>
          Pour toute question concernant le site ou le logiciel, vous pouvez contacter l&apos;éditeur via le dépôt
          public du projet : <A href={`${repoUrl}/issues`}>github.com/YOYO97122/SITE-YOYO-DISPLAY</A>.
        </p>

        <H2>2. Hébergement</H2>
        <p>
          Le site est hébergé par <strong className="text-ink">Vercel Inc.</strong>, 440 N Barranca Ave #4133,
          Covina, CA 91723, États-Unis — <A href="https://vercel.com">vercel.com</A>.
        </p>
        <p>
          Les fichiers d&apos;installation proposés en téléchargement sont hébergés par{" "}
          <strong className="text-ink">GitHub, Inc.</strong> (service GitHub Releases) —{" "}
          <A href="https://github.com">github.com</A>.
        </p>

        <H2>3. Propriété intellectuelle</H2>
        <p>
          Le nom {site.name}, son logo, son monogramme, les maquettes d&apos;interface, les textes et l&apos;ensemble
          des éléments graphiques de ce site sont la propriété de l&apos;éditeur. Toute reproduction, représentation
          ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite.
        </p>
        <p>
          Mac, MacBook Pro et macOS sont des marques d&apos;Apple Inc. Windows est une marque de Microsoft
          Corporation. Android est une marque de Google LLC. Samsung et Galaxy Tab sont des marques de Samsung
          Electronics Co., Ltd. NVIDIA et GeForce sont des marques de NVIDIA Corporation. Ces marques sont citées
          uniquement pour indiquer la compatibilité du logiciel. {site.name} n&apos;est ni affilié à ces sociétés, ni
          approuvé ou soutenu par elles.
        </p>

        <H2>4. Logiciel en version de test</H2>
        <p>
          Les applications {site.name} proposées au téléchargement (version 0.1.0) sont des versions de test. Elles
          sont fournies gratuitement, en l&apos;état, sans garantie de fonctionnement ni d&apos;adéquation à un usage
          particulier. Elles ne sont pas encore signées par Apple ni par Microsoft, ce qui explique les avertissements
          affichés par le système lors de l&apos;installation.
        </p>
        <p>
          Les empreintes SHA-256 publiées sur la <A href={`${repoUrl}/releases/tag/v0.1.0`}>page de la version</A>{" "}
          permettent de vérifier l&apos;intégrité des fichiers téléchargés. L&apos;éditeur ne saurait être tenu
          responsable des dommages résultant de l&apos;installation ou de l&apos;utilisation de ces versions de test,
          ni de fichiers obtenus depuis une autre source.
        </p>

        <H2>5. Données personnelles et cookies</H2>
        <p>
          Ce site ne propose ni formulaire, ni création de compte, et ne dépose aucun cookie de mesure
          d&apos;audience ou de publicité. L&apos;éditeur ne collecte pas de données personnelles.
        </p>
        <p>
          Comme tout hébergeur, Vercel peut enregistrer des données techniques de connexion (adresse IP, date,
          pages demandées) pour assurer le fonctionnement et la sécurité du service. Les téléchargements passent par
          GitHub, soumis à sa propre politique de confidentialité.
        </p>
        <p>
          Conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et
          Libertés, vous pouvez introduire une réclamation auprès de la CNIL (<A href="https://www.cnil.fr">cnil.fr</A>).
        </p>

        <H2>6. Droit applicable</H2>
        <p>Les présentes mentions légales sont régies par le droit français.</p>
      </div>
    </SimplePage>
  );
}
