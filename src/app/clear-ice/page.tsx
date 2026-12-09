import Link from "next/link";
import { SeoLandingPage } from "@/components/seo-landing-page";
import { createPageMetadata } from "@/lib/metadata";
import { ENGRAVING_PATH } from "@/lib/engraving";
import { ICE_FORMATS } from "@/lib/ice-fit";

export const metadata = createPageMetadata({
  path: "/clear-ice",
  title: "Clear ice : glaçons transparents, formats et gravure",
  description: "Qu’est-ce que la clear ice ? Comparez les formats Ice4Riches, choisissez votre verre et demandez un devis pour vos glaçons gravés avec logo, livrés dans toute l’Europe.",
});

export default function ClearIcePage() {
  return (
    <SeoLandingPage
      path="/clear-ice" serviceName="Guide de la clear ice Ice4Riches" entityType="Article"
      eyebrow="Le guide Clear Ice" title="Clear ice : choisir sa glace transparente"
      intro="La clear ice, ou glace cristalline, est une glace transparente utilisée pour présenter les cocktails et les spiritueux. Ice4Riches propose quatre formats pour les bars, hôtels, restaurants, yachts et événements. Dans l’atelier de gravure, vous pouvez simuler votre logo sur la glace, obtenir une estimation et demander un devis pour des glaçons gravés, livrés dans toute l’Europe."
      heroLink={{ href: ENGRAVING_PATH, label: "Glaçons gravés avec votre logo — livraison en Europe" }}
      highlights={[
        { value: "4 formats", label: "Cube, Old Fashioned, Collins et sphère" },
        { value: "Le bon verre", label: "Dimensions et usages à comparer avant la commande" },
        { value: "Atelier de gravure", label: "Logo, initiales ou motif selon faisabilité" },
      ]}
      sections={[
        { title: "Qu’est-ce que la clear ice ?", paragraphs: [
          "Clear ice signifie glace transparente. On parle aussi de glace cristalline ou de glaçons transparents. La congélation directionnelle limite les bulles d’air et les zones troubles pour obtenir une pièce visuellement plus nette.",
          "La transparence est un critère visuel ; elle ne suffit pas à garantir une fonte plus lente. La masse, la surface exposée, la température de la glace et celle de la boisson influencent la dilution.",
        ] },
        { title: "Quel format choisir pour votre cocktail ?", paragraphs: [
          "Le Deluxe Cube convient aux cocktails courts comme le Negroni. L’Old Fashioned, plus haut, demande davantage de hauteur utile dans le verre. Le Collins accompagne les highballs et long drinks. La sphère apporte une présentation ronde pour les spiritueux et les verres bas adaptés.",
          "Mesurez l’ouverture, la hauteur utile et le passage intérieur du verre. Pour un bloc carré dans un verre rond, vérifiez la diagonale de la section, pas seulement sa largeur. Ice Lab vous aide à comparer les mesures avec une marge de service.",
        ] },
        { title: "Où acheter de la clear ice ?", paragraphs: [
          "Ice4Riches livre de la clear ice partout en France et à Monaco pour les établissements et événements. Paris, Lyon, Bordeaux, Lille ou la Côte d’Azur : indiquez votre adresse pour préparer votre livraison. Pour l’international, contactez notre équipe.",
          "Le catalogue affiche les références, conditionnements et prix TTC. Après avoir choisi les quantités, transmettez votre demande par WhatsApp avec la date et l’adresse. Les disponibilités, délais et conditions de livraison sont confirmés avant le service.",
        ] },
        { title: "Comment demander une gravure de clear ice ?", paragraphs: [
          "Pour des glaçons personnalisés avec un logo, des initiales ou un motif, importez votre visuel dans l’atelier de gravure Ice4Riches.",
          "L’atelier propose un aperçu sur deux formats, une estimation et une demande de devis. Les glaçons gravés sont livrés dans toute l’Europe. L’équipe confirme le visuel, le tarif et la livraison avant production.",
        ] },
      ]}
      faq={[
        { question: "Clear ice et glaçons transparents désignent-ils le même produit ?", answer: "Oui. Clear ice est l’expression anglaise utilisée pour la glace transparente, également appelée glace cristalline. Il faut ensuite préciser le format, les dimensions et les quantités recherchés." },
        { question: "Ice4Riches propose-t-il de la clear ice aux professionnels ?", answer: "Oui. Ice4Riches s’adresse aux bars, hôtels, restaurants, traiteurs, yachts et organisateurs d’événements. Les besoins récurrents et les réceptions ponctuelles sont étudiés en fonction des formats, volumes, dates et lieux de service." },
        { question: "La clear ice peut-elle porter mon logo ?", answer: "Ice4Riches propose une prestation de gravure et personnalisation avec logo, initiales ou motif dans l’atelier de gravure. La faisabilité et le rendu sont étudiés selon le visuel et le format envisagé. La livraison des glaçons gravés est proposée dans toute l’Europe." },
        { question: "La clear ice fond-elle toujours moins vite ?", answer: "Non. La transparence ne garantit pas une durée de fonte. La taille, la forme, la masse de glace, les températures et le mouvement dans le verre influencent le refroidissement et la dilution." },
      ]}
      relatedLinks={[
        { href: ENGRAVING_PATH, title: "Gravure et glaçons personnalisés", description: "Testez votre logo, estimez votre prix et demandez un devis." },
        { href: "/glacons-pour-cocktails", title: "Le guide des cocktails", description: "Comparez les formats selon les verres, recettes et conditions de service." },
        { href: "/livraison-glacons-france", title: "Livraison partout en France", description: "Choisissez vos formats et préparez votre livraison, quelle que soit votre ville." },
      ]}
    >
      <section className="mx-auto max-w-5xl px-6 pt-16" aria-labelledby="formats-table">
        <h2 id="formats-table" className="mb-6 text-3xl">Les formats de clear ice Ice4Riches</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm leading-6">
            <caption className="sr-only">Dimensions et usages des quatre formats de glaçons transparents</caption>
            <thead><tr className="border-b border-white/30"><th scope="col" className="p-3">Format</th><th scope="col" className="p-3">Dimensions</th><th scope="col" className="p-3">Usages</th></tr></thead>
            <tbody>{ICE_FORMATS.map((format) => <tr key={format.id} className="border-b border-white/15"><th scope="row" className="p-3"><Link className="underline underline-offset-4" href={`/clear-ice/${format.id}`}>{format.title}</Link></th><td className="whitespace-nowrap p-3">{format.dimensions}</td><td className="p-3">{format.use}</td></tr>)}</tbody>
          </table>
        </div>
        <p className="mt-5 text-sm leading-6 text-white/70">Les fiches détaillent les dimensions, les conditionnements et les prix du catalogue, ainsi que les mesures à vérifier dans votre verre.</p>
      </section>
    </SeoLandingPage>
  );
}
