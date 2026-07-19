import Lungs from "../components/LungsApp";
import cities from "../data/cities.json";

const NAMES = cities.map((c) => c.city);
const clean = cities.filter((c) => c.pm25 <= 13).map((c) => c.city);
const dirty = cities.filter((c) => c.pm25 >= 40).map((c) => c.city);

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const valid = (n) => (NAMES.includes(n) ? n : null);

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const a = valid(sp?.a) || "Reykjavík";
  const b = valid(sp?.b) || "Delhi";
  const og = `/api/og?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`;
  const title = `${a} vs ${b} — Lungs of Your City`;
  return {
    title,
    openGraph: { title, images: [{ url: og, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, images: [og] },
  };
}

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const a = valid(sp?.a) || pick(clean);
  const b = valid(sp?.b) || pick(dirty);
  return <Lungs initialLeft={a} initialRight={b} />;
}
