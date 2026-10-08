"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowDownToLine, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Copy, CreditCard, Images, Mail, MapPin, Phone, QrCode, Send, Share2, ShieldCheck, Wrench, X } from "lucide-react";
import { createStoreVCard, type VisitStoreContent } from "@/lib/visit-store-content";
import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import styles from "./store.module.css";

type Modal = "qr" | "inquiry" | "share" | "gallery" | null;

export default function StoreCard({ content }: { content: VisitStoreContent }) {
  const { name, address, departments } = content;
  const whatsapp = `https://wa.me/${content.whatsapp.replace(/\D/g, "")}`;
  const maps = content.mapUrl;
  const phoneHref = `tel:${content.phone.replace(/[^+\d]/g, "")}`;
  const emailHref = `mailto:${content.email}`;
  const slides = content.slides.filter(Boolean);
  const galleryImages = content.gallery.filter(Boolean);
  const bank = [["Account name", content.accountName], ["Account number", content.accountNumber], ["IFSC", content.ifsc], ["Bank", content.bankName], ["Branch", content.bankBranch], ["UPI ID", content.upiId]].filter(([, value]) => value);
  const vcard = `data:text/vcard;charset=utf-8,${encodeURIComponent(createStoreVCard(content))}`;
  const [slide, setSlide] = useState(0);
  const [bannerHovered, setBannerHovered] = useState(false);
  const [gallery, setGallery] = useState(0);
  const [modal, setModal] = useState<Modal>(null);
  const [qr, setQr] = useState("");
  const [url, setUrl] = useState("");
  const [notice, setNotice] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (slides.length < 2 || bannerHovered || modal) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setSlide(current => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [slides.length, bannerHovered, modal]);

  function openModal(next: Modal) {
    setNotice("");
    setModal(next);
    setUrl(window.location.origin + "/visit-card");
    dialog.current?.showModal();
  }

  async function showQR() {
    openModal("qr");
    setQr("");
    try {
      const QRCode = await import("qrcode");
      setQr(await QRCode.toDataURL(window.location.origin + "/visit-card", { width: 320, margin: 2, errorCorrectionLevel: "M" }));
    } catch { setNotice("Unable to generate the QR code. Please share the page link instead."); }
  }

  async function copy(value: string) {
    try { await navigator.clipboard.writeText(value); setNotice("Copied to clipboard."); }
    catch { setNotice("Copy is unavailable. Please select and copy the text manually."); }
  }

  async function share() {
    const link = window.location.origin + "/visit-card";
    if (navigator.share) {
      try { await navigator.share({ title: name, text: `Connect with ${name}`, url: link }); return; }
      catch (err) { if (err instanceof Error && err.name === "AbortError") return; }
    }
    openModal("share");
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/store-inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your enquiry.");
      setStatus("success");
      form.reset();
    } catch (err) { setStatus("error"); setError(err instanceof Error ? err.message : "Please try again or call us."); }
  }

  return <div className={styles.page}>
    <div className={styles.wrap}>
      <div className={styles.breadcrumb}><Link href="/">Home</Link><span>/</span><span>Visit Store</span></div>
      <div className={styles.intro}><div><p className={styles.eyebrow}>{content.eyebrow}</p><h1>{content.heading}</h1></div><p>{content.introduction}</p></div>
      <div className={styles.layout}>
        <section className={styles.profile} aria-label="Business card">
          {slides.length > 0 && <div className={styles.banner} onMouseEnter={() => setBannerHovered(true)} onMouseLeave={() => setBannerHovered(false)}>
            <Image src={slides[slide % slides.length]} alt={`${name} product showcase ${slide % slides.length + 1}`} fill sizes="(max-width: 800px) 100vw, 460px" className={styles.slide} priority />
          </div>}
          <div className={styles.profileBody}>
            {content.logo && <Image src={content.logo} alt={`${name} logo`} width={86} height={86} className={styles.logo} />}
            <p className={styles.eyebrow}>{content.brand}</p>
            <h2>{name}</h2>
            <p className={styles.cert}><ShieldCheck size={16} /> {content.certification}</p>
            <div className={styles.quick}><a href={phoneHref}><Phone /><span>Call us</span></a><a href={whatsapp} target="_blank" rel="noreferrer"><WhatsAppIcon /><span>WhatsApp</span></a><a href={emailHref}><Mail /><span>Email</span></a><a href={maps} target="_blank" rel="noreferrer"><MapPin /><span>Directions</span></a></div>
            <a className={styles.primary} href={vcard} download="business-contact.vcf"><ArrowDownToLine size={18} /> Save contact</a>
            <div className={styles.twoButtons}><button onClick={showQR}><QrCode size={18} /> QR code</button><button onClick={share}><Share2 size={18} /> Share card</button></div>
            <div className={styles.socials}>{content.socialLinks.filter(link => link.href && link.label).map((link, i) => <a key={i} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
          </div>
        </section>
        <div className={styles.details}>
          <div className={styles.mobileOverview}><DetailPanel title="About us" label={<>About us <ChevronRight size={18} /></>}><div className={styles.sectionBody}><p className={styles.label}>{content.eyebrow}</p><h3>{content.heading}</h3><p>{content.introduction}</p><p className={styles.label}>{content.connectHeading}</p><p>{content.connectDescription}</p></div></DetailPanel></div>
          <section className={styles.connect}><div><p className={styles.eyebrow}>{content.connectEyebrow}</p><h2>{content.connectHeading}</h2><p>{content.connectDescription}</p></div><button onClick={() => openModal("inquiry")} className={styles.primary}>Send inquiry <ArrowRight size={18} /></button>{content.catalogue && <a href={content.catalogue} download className={styles.catalogue}><ArrowDownToLine size={18} /> Download catalogue <span>PDF</span></a>}</section>
          <DetailPanel title="Contact details" label={<> <MapPin size={21} /> Contact details <ChevronRight size={18} /> </>}> <div className={styles.sectionBody}><p className={styles.label}>COME VISIT US</p><p>{address}</p><a className={styles.textLink} href={maps} target="_blank" rel="noreferrer">Get directions <ArrowRight size={16} /></a><div className={styles.contactRows}><a href={phoneHref}><Phone size={17} /> {content.phone}</a><a href={emailHref}><Mail size={17} /> {content.email}</a></div></div></DetailPanel>
          <DetailPanel title="Services / Products" label={<> <Wrench size={21} /> Services / Products <ChevronRight size={18} /> </>}> <div className={styles.sectionBody}><p>{content.servicesDescription}</p><div className={styles.departments}>{departments.filter(item => item.phone).map(({label, phone}) => <a key={label} href={`tel:${phone.replace(/[^+\d]/g, "")}`}><span>{label}</span><strong>{phone}</strong><Phone size={17} /></a>)}</div><Link className={styles.textLink} href="/products">Explore our products <ArrowRight size={16} /></Link></div></DetailPanel>
          {galleryImages.length > 0 && <DetailPanel title="Gallery" label={<> <Images size={21} /> Gallery <ChevronRight size={18} /> </>}> <div className={styles.gallery}>{galleryImages.map((src, i) => <button key={i} aria-label={`View gallery image ${i + 1}`} onClick={() => { setGallery(i); openModal("gallery"); }}><Image src={src} alt={`Product catalogue preview ${i + 1}`} width={260} height={260} sizes="(max-width: 800px) 40vw, 180px" /></button>)}</div></DetailPanel>}
          <DetailPanel title="Legal information" label={<> <ShieldCheck size={21} /> Legal information <ChevronRight size={18} /> </>}> <div className={styles.sectionBody}><dl className={styles.facts}><div><dt>GSTIN (Kerala)</dt><dd>{content.gstin}</dd></div><div><dt>MSME registration</dt><dd>{content.msme}</dd></div><div><dt>Certification</dt><dd>{content.certification}</dd></div></dl></div></DetailPanel>
          {content.showPayments && <DetailPanel title="Payments" label={<> <CreditCard size={21} /> Payments <ChevronRight size={18} /> </>}> <div className={styles.sectionBody}><dl className={styles.facts}>{bank.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}{["Account number", "IFSC", "UPI ID"].includes(label) && <button className={styles.copy} aria-label={`Copy ${label}`} onClick={() => copy(value)}><Copy size={15} /></button>}</dd></div>)}</dl>{content.paymentQR && <Image src={content.paymentQR} alt={`${name} payment QR code`} width={280} height={360} className={styles.paymentQR} />}<p className={styles.label}>Scan using your UPI app</p><a className={styles.textLink} href={`upi://pay?pa=${encodeURIComponent(content.upiId)}&pn=${encodeURIComponent(content.accountName)}`}>Open UPI app <ArrowRight size={16} /></a></div></DetailPanel>}
          <p className={styles.status} role="status">{notice}</p>
        </div>
      </div>
    </div>
    <dialog ref={dialog} className={styles.dialog} onClose={() => setModal(null)} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }} aria-labelledby="store-dialog-title">
      <div className={styles.modalBody}><button className={styles.close} aria-label="Close dialog" onClick={() => dialog.current?.close()}><X size={22} /></button>
        <h2 id="store-dialog-title">{modal === "qr" ? "Scan. Save. Connect." : modal === "inquiry" ? "Send an inquiry" : modal === "gallery" ? `Gallery ${gallery % galleryImages.length + 1} / ${galleryImages.length}` : "Share our business card"}</h2>
        {modal === "qr" && <><p>Scan to open this business card on your phone.</p>{qr ? <><Image src={qr} alt="QR code linking to this business card" width={280} height={280} unoptimized className={styles.qr} /><a className={styles.primary} href={qr} download="new-india-business-card-qr.png"><ArrowDownToLine size={18} /> Download QR code</a></> : <p role="status">{notice || "Generating QR code…"}</p>}<p className={styles.url}>{url}</p></>}
        {modal === "share" && <><p>Send our contact card to a friend or colleague.</p><input aria-label="Business card link" value={url} readOnly onFocus={e => e.target.select()} /><button className={styles.primary} onClick={() => copy(url)}><Copy size={18} /> Copy link</button><a className={styles.textLink} href={`https://wa.me/?text=${encodeURIComponent(`${name} ${url}`)}`} target="_blank" rel="noreferrer">Share on WhatsApp <ArrowRight size={16} /></a></>}
        {modal === "gallery" && galleryImages.length > 0 && <><Image className={styles.galleryPreview} src={galleryImages[gallery % galleryImages.length]} alt={`Product catalogue page ${gallery + 1}`} width={800} height={800} /><div className={styles.twoButtons}><button aria-label="Previous gallery image" onClick={() => setGallery((gallery + galleryImages.length - 1) % galleryImages.length)}><ChevronLeft size={18} /> Previous</button><button aria-label="Next gallery image" onClick={() => setGallery((gallery + 1) % galleryImages.length)}>Next <ChevronRight size={18} /></button></div></>}
        {modal === "inquiry" && (status === "success" ? <div className={styles.success}><CheckCircle2 size={42} /><h3>Thank you for reaching out.</h3><p>Your enquiry has been sent. Our team will get back to you.</p><button className={styles.primary} onClick={() => setStatus("idle")}>Send another inquiry</button></div> : <><p>{content.inquiryDescription}</p><form onSubmit={submit} className={styles.form}><label>Full name<input name="name" autoComplete="name" required maxLength={120} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label><label>Phone number<input name="phone" type="tel" autoComplete="tel" required minLength={7} maxLength={25} /></label><label>Message<textarea name="message" rows={4} required maxLength={3000} /></label><div className={styles.honeypot} aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>{error && <p role="alert" className={styles.error}>{error}</p>}<button className={styles.primary} disabled={status === "sending"}><Send size={17} />{status === "sending" ? "Sending…" : "Send inquiry"}</button></form><div className={styles.alternatives}><a href={`sms:${content.phone.replace(/[^+\d]/g, "")}?body=Hello!`}>Send SMS</a><a href={whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp ↗</a></div></>)}
        <p className={styles.status} role="status">{notice}</p>
      </div>
    </dialog>
  </div>;
}

// Native dialogs keep long details accessible without expanding the mobile card.
function DetailPanel({ title, label, children }: { title: string; label: ReactNode; children: ReactNode }) {
  const panel = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return <>
    <details className={`${styles.accordion} ${styles.desktopDetail}`}><summary>{label}</summary>{children}</details>
    <button className={styles.mobileDetail} onClick={() => panel.current?.showModal()} aria-haspopup="dialog">{label}</button>
    <dialog ref={panel} className={styles.dialog} aria-labelledby={titleId} onClick={event => { if (event.target === event.currentTarget) panel.current?.close(); }}>
      <div className={styles.modalBody}><button className={styles.close} aria-label="Close details" onClick={() => panel.current?.close()}><X size={22} /></button><h2 id={titleId}>{title}</h2>{children}</div>
    </dialog>
  </>;
}
