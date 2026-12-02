import type { Theme } from "./trinity/kit";

/* Four sample booking websites. Every business, person, price and review here is made up. */

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (by: string) => `https://unsplash.com/@${by}?utm_source=trinity_booking_prototype&utm_medium=referral`;
export type Photo = { id: string; by: string };
const P = (id: string, by: string): Photo => ({ id, by });

export type ModelInfo = { slug: string; name: string; kind: string; usedBy: string; special: string; hero: Photo; color: string; theme: Theme };

export const PH = {
  // salon
  stylist: P("1580618672591-eb180b1a973f", "awcreativeut"),
  barber: P("1605497788044-5a32c7078486", "delfipan"),
  salonRoom: P("1633681926022-84c23e8cb2d6", "benyamin_bohlouli"),
  salonChairs: P("1521590832167-7bcbfaa6381f", "guipetri"),
  salonDark: P("1560066984-138dadb4c035", "awcreativeut"),
  nails: P("1632345031435-8727f6897d53", "giorgiotrovato"),
  nailsDark: P("1604654894610-df63bc536371", "b_elena"),
  facial: P("1570172619644-dfd03ed5d881", "rosarafael"),
  // clinic
  doctor: P("1532938911079-1b06ac7ceec7", "impulsq"),
  doctorSteth: P("1638202993928-7267aad84c31", "freestockpro"),
  consult: P("1758273240360-76b908e7582a", "silverkblack"),
  telecall: P("1576091160550-2173dba999ef", "nci"),
  reception: P("1519494026892-80bbd2d6fd0d", "m_dominguez_marketing"),
  lobby: P("1578991624414-276ef23a534f", "smartworkscoworking"),
  steth: P("1655313719493-16ebe4906441", "etactics"),
  stethDesk: P("1505751172876-fa1923c5c528", "hush52"),
  // turf
  turfGreen: P("1517747614396-d21a78b850e8", "izuddinhelmi"),
  turfLine: P("1459865264687-595d652de67e", "schuh"),
  futsal: P("1587384474964-3a06ce1ce699", "pascalswier"),
  turfNight: P("1759210720456-c9814f721479", "tami171091"),
  badminton: P("1626224583764-f87db24ac4ea", "muktasimazlan"),
  cricket: P("1729027696167-0f3aa8e92e64", "ultimate_contents"),
  net: P("1521342877220-c9d6e14213f1", "benhershey"),
  // stay
  ball: P("1570498839593-e565b39455fc", "jasonrcharters"),
  cottage: P("1647771167457-c82f4850bb7e", "alka_jha"),
  cottage2: P("1566571807426-61eca847576f", "oanhmj"),
  pool: P("1636598283264-664035b8d4e1", "im_prateek"),
  hills: P("1560357647-62a43d9897bb", "paras_787"),
  forest: P("1710612198146-77512950a4b7", "notsoaakash"),
  falls: P("1655128633542-b6b7e86e93b4", "benstan"),
  valley: P("1586847206971-964c9376bc03", "smmrtrain"),
  roomWood: P("1611892440504-42a792e24d32", "visualsofdana"),
  roomBright: P("1582719478250-c89cae4dc85b", "akaunas"),
  roomView: P("1602002418082-a4443e081dd1", "upgradedpoints"),
  cherries: P("1586095516671-d085ff58cdd4", "egorghetto"),
  cherries2: P("1515694590185-73647ba02c10", "clintmckoy"),
};

export const MODELS: ModelInfo[] = [
  {
    slug: "salon",
    name: "Velvet Salon & Spa",
    kind: "Salon, spa & beauty",
    usedBy: "Salons, spas, barbers, nail studios, makeup artists, tattoo studios",
    special: "Pick several services, choose a stylist, see the total time and price, then grab a slot",
    hero: PH.stylist,
    color: "#D4A373",
    theme: { bg: "#100D0C", text: "#F6EFE8", muted: "#A89C92", accent: "#D4A373", accentText: "#1A120B", card: "#1A1513", line: "#2E2622", soft: "#221C19", display: '"Cormorant Garamond", Georgia, serif', dark: true },
  },
  {
    slug: "clinic",
    name: "CarePlus Multispeciality",
    kind: "Doctor & hospital appointments",
    usedBy: "Hospitals, clinics, diagnostic labs, physiotherapy, vets, counsellors",
    special: "Choose a speciality and doctor, get a token number, see the live queue, or book a video consult",
    hero: PH.consult,
    color: "#2563EB",
    theme: { bg: "#F4F7FC", text: "#0E1A33", muted: "#53607A", accent: "#2563EB", accentText: "#FFFFFF", card: "#FFFFFF", line: "#DDE5F2", soft: "#EAF0FB", display: '"Space Grotesk", Inter, sans-serif' },
  },
  {
    slug: "turf",
    name: "KickOff Arena",
    kind: "Sports turf & courts",
    usedBy: "Turfs, badminton and pickleball courts, gyms, studios, coworking and meeting rooms",
    special: "A live grid of courts and hours with peak pricing, and the bill split between friends",
    hero: PH.turfNight,
    color: "#22C55E",
    theme: { bg: "#07120B", text: "#ECFDF3", muted: "#8FB39C", accent: "#4ADE80", accentText: "#052E16", card: "#0D1E13", line: "#1A3323", soft: "#11271A", display: '"Space Grotesk", Inter, sans-serif', dark: true },
  },
  {
    slug: "stay",
    name: "Misty Hills Homestay",
    kind: "Homestays, hotels & resorts",
    usedBy: "Homestays, hotels, resorts, villas, campsites, PG and hostels",
    special: "Pick check-in and check-out on a calendar, choose a room, guests and add-ons, and see the full bill",
    hero: PH.cottage,
    color: "#4D7C0F",
    theme: { bg: "#F5F2E9", text: "#1F2A1A", muted: "#5F6B57", accent: "#4D7C0F", accentText: "#FFFFFF", card: "#FFFFFF", line: "#E0DCCB", soft: "#ECE8D9", display: '"Fraunces", Georgia, serif' },
  },
];

export const getModel = (slug: string) => MODELS.find((m) => m.slug === slug);
export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
