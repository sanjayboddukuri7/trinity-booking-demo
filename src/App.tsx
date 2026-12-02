import { useEffect, type ComponentType } from "react";
import { getModel } from "./models";
import { useRoute, useSmoothScroll } from "./trinity/kit";
import Home from "./Home";
import Salon from "./sites/Salon";
import Clinic from "./sites/Clinic";
import Turf from "./sites/Turf";
import Stay from "./sites/Stay";

const SITES: Record<string, ComponentType> = { salon: Salon, clinic: Clinic, turf: Turf, stay: Stay };

export default function App() {
  useSmoothScroll();
  const [slug] = useRoute();
  const m = slug ? getModel(slug) : undefined;
  useEffect(() => {
    document.title = m ? `${m.name} · Booking (Prototype) by Trinity Tech` : "Booking (Prototype) — booking websites by Trinity Tech";
  }, [m]);
  const Site = m ? SITES[m.slug] : null;
  return Site ? <Site key={m!.slug} /> : <Home />;
}
