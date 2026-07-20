import CityCard from "../components/CityCard";
import { CITIES } from "../lib/cities";

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const city = CITIES.find((c) => c.slug === sp?.city);
  if (!city) return {};
  const title = `${city.city} — Bharat Nagar Ratings (${city.overall} OVR)`;
  return { title, openGraph: { title }, twitter: { title } };
}

export default function Page() {
  return <CityCard />;
}
