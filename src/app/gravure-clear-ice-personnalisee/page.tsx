import { EngravingStudio } from "@/components/engraving/engraving-studio";
import { ENGRAVING_PATH } from "@/lib/engraving";
import { SeoLandingPage } from "@/components/seo-landing-page";
import { LOCAL_PAGES } from "@/lib/local-pages";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  path: ENGRAVING_PATH,
  title: "Gravure de clear ice et glaçons personnalisés",
  description:
    "Importez votre logo, simulez la gravure en 3D et demandez un devis pour vos glaçons personnalisés. Livraison dans toute l’Europe, sur confirmation.",
});

const faq = [
  {
    question: "Livrez-vous des glaçons personnalisés dans toute l’Europe ?",
    answer:
      "Oui. Ice4Riches livre ses glaçons personnalisés dans toute l’Europe, y compris en France et à Monaco. Dans l’atelier, importez votre logo, choisissez le format et la quantité, puis indiquez la date souhaitée, l’adresse et le pays de livraison. L’équipe confirme les frais et le créneau avant production.",
  },
  {
    question: "Peut-on graver un logo, des initiales ou un motif dans un glaçon ?",
    answer:
      "Oui. Ice4Riches étudie les logos de marques ou d’établissements, les initiales et les motifs pour personnaliser la clear ice. Le rendu, l’emplacement et le format de glace sont validés selon le visuel et la faisabilité du projet.",
  },
  {
    question: "Quel est le prix des glaçons gravés ?",
    answer:
      "L’atelier calcule le prix estimatif des glaçons, de la gravure, du calibrage et de la TVA. Le coût de livraison est calculé pour les tournées à Cannes et confirmé par l’équipe pour les autres destinations.",
  },
  {
    question: "Quel délai et quelle quantité minimum prévoir pour une personnalisation ?",
    answer:
      "Le délai et les quantités acceptées sont confirmés directement pour chaque projet. Indiquez votre date et votre volume souhaités dès la première demande. La disponibilité n’est pas garantie avant confirmation par Ice4Riches.",
  },
  {
    question: "Comment envoyer mon logo pour la gravure ?",
    answer:
      "Déposez votre fichier PNG, JPG, WebP ou SVG dans l’atelier. Le diagnostic en ligne aide à repérer les détails fins ou les aplats. Le fichier et le motif sélectionné sont transmis avec votre demande de devis pour validation.",
  },
  {
    question: "Comment demander un devis pour des glaçons personnalisés ?",
    answer:
      "Envoyez votre demande depuis l’atelier. Ice4Riches vous contacte pour confirmer le logo, le tarif et la livraison. Si vous acceptez le devis, le paiement intégral se fait par virement avant production.",
  },
];

export default function GravureClearIcePage() {
  return (
    <SeoLandingPage
      path={ENGRAVING_PATH}
      serviceName="Atelier de gravure et personnalisation de clear ice"
      eyebrow="Gravure sur mesure"
      title="Atelier de gravure Clear Ice"
      intro="Importez votre logo, simulez le rendu et consultez votre estimation avant de demander un devis. Ice4Riches livre les glaçons gravés dans toute l’Europe."
      studio={<EngravingStudio />}
      areaServed={["Europe", "France", "Monaco"]}
      highlights={[
        { value: "Logo, initiales, motif", label: "Une signature adaptée à votre projet" },
        { value: "Estimation en direct", label: "Glace, gravure et calibrage" },
        { value: "Toute l’Europe", label: "Livraison confirmée selon l’adresse et la date" },
      ]}
      sections={[
        {
          title: "Qu’est-ce que la clear ice personnalisée ?",
          paragraphs: [
            "La clear ice désigne une glace transparente destinée notamment au service des cocktails et des spiritueux. La personnalisation lui ajoute un signe distinctif : le logo de votre maison, des initiales ou un motif lié à votre événement.",
            "Chez Ice4Riches, la gravure fait l’objet d’une étude spécifique. Le format de glace, l’emplacement du visuel et sa faisabilité sont confirmés avec vous avant validation du projet.",
          ],
        },
        {
          title: "Une signature pour vos cocktails et événements",
          paragraphs: [
            "La personnalisation peut accompagner l’identité d’un bar ou d’un hôtel, une réception de mariage, un lancement de marque ou un service à bord d’un yacht. Le visuel doit être pensé avec le verre et la présentation du cocktail.",
            "Parmi les projets à étudier : un logo pour un cocktail signature, des initiales pour une réception privée ou un motif pour un événement de marque. Chaque demande reste soumise à validation de la faisabilité.",
          ],
          bullets: ["Bars et hôtels", "Mariages et réceptions privées", "Événements de marque", "Yachts et conciergeries"],
        },
        {
          title: "Comment préparer votre demande de devis ?",
          paragraphs: [
            "Essayez votre logo sur un Deluxe Cube ou un Old Fashioned. Sélectionnez le nombre de cartons de 60 glaçons gravés sur le dessus, puis indiquez la date, l’adresse et le pays de livraison avant d’envoyer votre demande de devis.",
            "Après réception de votre demande, notre équipe confirme la faisabilité, le tarif et la livraison. Pour un autre format ou un emplacement différent, écrivez à hello@ice4riches.com.",
          ],
          bullets: ["Logo, initiales ou motif", "Quantités souhaitées", "Date et lieu de service", "Verres et format envisagé"],
        },
        {
          title: "Livraison de glaçons gravés dans toute l’Europe",
          paragraphs: [
            "Ice4Riches livre ses glaçons gravés dans toute l’Europe, y compris en France et à Monaco, pour les bars, hôtels, yachts et événements. Demandez votre devis dans l’atelier.",
            "Pour un hôtel, une villa, un lieu de réception ou un yacht, indiquez l’adresse et les contraintes d’accès dans votre demande. Le lieu et la date permettent de confirmer les modalités adaptées à votre projet.",
          ],
        },
      ]}
      faq={faq}
      relatedLinks={[
        { href: "/livraison-glacons-france", title: "Livraison partout en France", description: "Préparez la livraison de vos glaçons, où que vous soyez en France." },
        ...LOCAL_PAGES.map((page) => ({
          href: `/livraison-clear-ice/${page.slug}`,
          title: `Clear Ice à ${page.city}`,
          description: `Découvrez l’offre locale pour vos cocktails et événements à ${page.city}.`,
        })),
        {
          href: "/professionnels-evenements",
          title: "Professionnels et événements",
          description: "Préparez les formats et les quantités pour votre service.",
        },
      ]}
    />
  );
}
