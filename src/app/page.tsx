import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Treatments from "@/components/Treatments";
import FeaturedTreatment from "@/components/FeaturedTreatment";
import Technology from "@/components/Technology";
import Doctors from "@/components/Doctors";
import PatientJourney from "@/components/PatientJourney";
import Testimonials from "@/components/Testimonials";
import BeforeAfter from "@/components/BeforeAfter";
import AppointmentForm from "@/components/AppointmentForm";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <TrustBar />
        <About />
        <Treatments />
        <FeaturedTreatment />
        <Technology />
        <Doctors />
        <PatientJourney />
        <Testimonials />
        <BeforeAfter />
        <AppointmentForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
