import FeaturedListings from "./components/Homepage/FeaturedListings";
import HomeBanner from "./components/Homepage/HomeBanner";
import HowItWorks from "./components/Homepage/HowItWorks";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HomeBanner />
      <FeaturedListings/>
      <HowItWorks/>
    </main>
  );
}
