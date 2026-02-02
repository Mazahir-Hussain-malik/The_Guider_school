import Image from "next/image";
import Navber from "@/components/Navbar";
import HeroSection from "@/components/hero-section";
import AboutInstitution from "@/components/about";
import AcademicPrograms from "@/components/academic-programs";
import WhyChooseUs from "@/components/choose_us";
import CampusGallery from "@/components/Campusgallery";
import ContactSection from "@/components/contact";
import Footer from "@/components/footer";
import AdmissionSection from "@/components/Admission section";
export default function Home() {
  return (
    <div className=" ">
      <Navber />
      <HeroSection />
      <AboutInstitution />
      <AcademicPrograms />
      <AdmissionSection />
      <WhyChooseUs />
      <CampusGallery />
      <ContactSection />
      <Footer />
    </div>
  );
}
