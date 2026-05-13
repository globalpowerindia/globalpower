import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SupportHero from "@/components/SupportHero";
import SupportForm from "@/components/SupportForm";
import ContactCenter from "@/components/ContactCenter";
import { getSiteContent } from "@/lib/site-content";


export default async function SupportPage() {
  const content = await getSiteContent();

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-21 lg:pt-22">
        <SupportHero image={content.contact.heroImage} />
        <SupportForm image={content.contact.supportFormImage} />
        <ContactCenter contacts={content.contact.contacts} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
