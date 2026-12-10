import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Venue from "@/components/Venue";
import Facilities from "@/components/Facilities";
import Rooms from "@/components/Rooms";
import Reviews from "@/components/Reviews";
import AddOns from "@/components/AddOns";
import Host from "@/components/Host";
import Location from "@/components/Location";
import Eco from "@/components/Eco";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Page() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Venue />
        <Facilities />
        <Rooms />
        <Reviews />
        <AddOns />
        <Host />
        <Location />
        <Eco />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
