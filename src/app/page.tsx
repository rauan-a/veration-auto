import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { CtaBand } from "@/components/sections/CtaBand";
import { Rating } from "@/components/sections/Rating";
import { Gallery } from "@/components/sections/Gallery";
import { Faq } from "@/components/sections/Faq";
import { BookingForm } from "@/components/sections/BookingForm";
import { Contacts } from "@/components/sections/Contacts";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { MobileCta } from "@/components/sections/MobileCta";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyUs />
        <CtaBand />
        <Rating />
        <Gallery />
        <Faq />
        <BookingForm />
        <Contacts />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileCta />
    </>
  );
}
