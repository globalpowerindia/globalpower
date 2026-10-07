export const fallbackVisitStore = {
  seoTitle: "New India Engineering Stores | Global Power Tools",
  seoDescription: "Connect with New India Engineering Stores, Vennala. Download our catalogue, save our contact, explore products and send an enquiry.",
  eyebrow: "YOUR CONNECTION TO QUALITY TOOLS",
  heading: "Let’s get to work.",
  introduction: "Our products. Our people. Everything you need to connect with us, in one place.",
  brand: "GLOBAL POWER INDIA",
  name: "New India Engineering Stores",
  certification: "An ISO 9001 : 2015 Certified Company",
  logo: "/store/logo.jpg",
  slides: Array.from({ length: 5 }, (_, i) => `/store/slide-${i + 1}.png`),
  phone: "+917034127770",
  whatsapp: "+917034127770",
  email: "newindiaengineeringstores@gmail.com",
  address: "42/334, Astin Towers, Ambedkar Road, Near St. Mathews Church, Vennala, Ernakulam – 682028, Kerala, India",
  mapUrl: "https://maps.app.goo.gl/qvztRnfzZ74LzgMK8",
  website: "https://globalpowerindia.in",
  socialLinks: [
    { label: "Facebook", href: "https://www.facebook.com/globalpowertools" },
    { label: "Instagram", href: "https://www.instagram.com/globalpowertools/" },
    { label: "YouTube", href: "https://www.youtube.com/@globalpower777" },
  ],
  connectEyebrow: "BUILT FOR EVERY JOB",
  connectHeading: "Powering your next project.",
  connectDescription: "Importer, manufacturer & wholesale supplier. Talk to our team for products, service and spare parts.",
  catalogue: "/store/catalogue.pdf",
  servicesDescription: "Importer, manufacturer and wholesale supplier of power tools. Contact the right team for your requirement.",
  departments: [
    { label: "General enquiries", phone: "+917034127770" },
    { label: "Sales", phone: "+917902777085" },
    { label: "Service", phone: "+917511113399" },
    { label: "Spare parts", phone: "+917902777084" },
  ],
  gallery: Array.from({ length: 10 }, (_, i) => `/store/gallery-${i + 1}.png`),
  gstin: "32AFIPK7281A1ZR",
  msme: "UDYAM-KL-02-0008476",
  showPayments: true,
  accountName: "NEW INDIA ENGINEERING STORES",
  accountNumber: "0423083000000034",
  ifsc: "SIBL0000423",
  bankName: "SOUTH INDIAN BANK",
  bankBranch: "VENNALA, ERANAKULAM",
  upiId: "qr.newindia@sib",
  paymentQR: "/store/payment.png",
  inquiryDescription: "Tell us what you need. We’ll help you find the right tool.",
};

export type VisitStoreContent = typeof fallbackVisitStore;

/** Escape user-editable text so it cannot introduce additional vCard properties. */
export function createStoreVCard(content: VisitStoreContent) {
  const escape = (value: string) => value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
  return ["BEGIN:VCARD", "VERSION:3.0", `N:;${escape(content.name)};;;`, `FN:${escape(content.name)}`, `ORG:${escape(content.name)}`,
    `TEL;TYPE=WORK,VOICE:${escape(content.phone)}`, `EMAIL;TYPE=WORK:${escape(content.email)}`,
    `ADR;TYPE=WORK:;;${escape(content.address)};;;;`, `URL:${escape(content.website)}`, "END:VCARD", ""].join("\r\n");
}
