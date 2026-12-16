import { useEffect } from "react";
import { ArrowUpRight, Droplets, GraduationCap, HeartPulse, Landmark, Network, Scale, ShieldCheck, Sparkles, Users, Waves, HandHeart } from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/shared/SEOHead";

const services = [
  { icon: ShieldCheck, number: "01", title: "Migrant Welfare & Diaspora Protection", text: "Supporting the dignity, safety and practical needs of migrants and diaspora communities through information, advocacy and community-led support." },
  { icon: Scale, number: "02", title: "Rights & Representation", text: "Creating pathways for people and communities to be heard, represented and connected with relevant support." },
  { icon: GraduationCap, number: "03", title: "Education & Global Scholarships", text: "Expanding access to learning, skills and scholarship opportunities for people seeking a stronger future." },
  { icon: HandHeart, number: "04", title: "Social Welfare & Crisis Relief", text: "Responding to hardship with community-centred welfare and relief initiatives, without overstating programmes or outcomes." },
  { icon: Sparkles, number: "05", title: "Economic Innovation & Grants", text: "Exploring responsible ways to help people develop livelihoods, ideas and sustainable economic opportunity." },
  { icon: Network, number: "06", title: "Global Diaspora Network", text: "Connecting people across communities and borders around shared identity, service and mutual support." },
  { icon: HeartPulse, number: "07", title: "Healthcare Infrastructure & Access", text: "Advancing the goal of more accessible healthcare infrastructure and reliable community support." },
  { icon: Users, number: "08", title: "Women Empowerment & Artisans", text: "Supporting women’s agency, skills, creative work and access to opportunity through inclusive community development." },
  { icon: Waves, number: "09", title: "Youth Development & Sports", text: "Encouraging youth participation, confidence, wellbeing and constructive pathways through development and sport." },
  { icon: Droplets, number: "10", title: "Clean Water & Sanitation", text: "Working toward dignified access to clean water, sanitation awareness and resilient community infrastructure." },
];

const officialLinks = [
  ["Foundation website", "https://www.orakzai.org/"],
  ["Mission & vision", "https://www.orakzai.org/"],
  ["Services & programmes", "https://www.orakzai.org/"],
  ["Leadership", "https://www.orakzai.org/"],
  ["Impact reports", "https://www.orakzai.org/"],
  ["Latest news", "https://www.orakzai.org/"],
  ["Contact", "https://www.orakzai.org/"],
];

function SectionLabel({ children }: { children: string }) {
  return <div className="flex items-center gap-3 mb-5"><span className="h-px w-9 bg-[#b89445]" /><span className="text-[#b89445] font-mono text-[10px] tracking-[0.28em] uppercase">{children}</span></div>;
}

export default function OrakzaiFoundation() {
  useEffect(() => {
    const id = "orakzai-foundation-entity-schema";
    document.getElementById(id)?.remove();
    const script = document.createElement("script");
    script.id = id;
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "AboutPage", "@id": "https://faisalorakzai.com/orakzai-foundation/#webpage", "url": "https://faisalorakzai.com/orakzai-foundation/", "name": "Orakzai Foundation — Faisal Orakzai", "about": { "@id": "https://www.orakzai.org/#organization" }, "mainEntity": { "@id": "https://www.orakzai.org/#organization" }, "isPartOf": { "@id": "https://faisalorakzai.com/#website" } },
        { "@type": "Organization", "@id": "https://www.orakzai.org/#organization", "name": "Orakzai Foundation", "url": "https://www.orakzai.org/", "logo": "https://faisalorakzai.com/orakzai-foundation-logo.png", "description": "An independent community and humanitarian initiative focused on supporting vulnerable communities and expanding opportunities.", "founder": { "@id": "https://faisalorakzai.com/#person" }, "sameAs": ["https://www.orakzai.org/"] },
        { "@type": "Person", "@id": "https://faisalorakzai.com/#person", "name": "Muhammad Faisal Orakzai", "url": "https://faisalorakzai.com/founder", "jobTitle": "Founder & Chairman, Orakzai Foundation", "sameAs": ["https://www.linkedin.com/in/faisalorakzaii", "https://x.com/faisalorakzaii", "https://www.instagram.com/faisalorakzaii"] },
      ],
    });
    document.head.appendChild(script);
    return () => document.getElementById(id)?.remove();
  }, []);

  return (
    <div className="foundation-page bg-[#050505] text-[#f5f5f0] min-h-screen overflow-hidden">
      <SEOHead title="Faisal Orakzai & Orakzai Foundation | Founder & Mission" description="Discover Faisal Orakzai's founding vision for Orakzai Foundation, its humanitarian mission, leadership, community initiatives and global development objectives." path="/orakzai-foundation/" type="profile" image="https://faisalorakzai.com/faisal-official-knowledge-panel.jpg" imageType="image/jpeg" imageWidth={1200} imageHeight={1800} imageAlt="Faisal Orakzai, Founder and Chairman of Orakzai Foundation" breadcrumbLabel="Orakzai Foundation" keywords="Orakzai Foundation, Faisal Orakzai, humanitarian initiative, diaspora, community development" />

      <section className="relative bg-[#050505] text-white pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(120deg, transparent 0 48%, rgba(207,169,79,.24) 48.2%, transparent 48.5%), radial-gradient(circle at 80% 20%, rgba(207,169,79,.32), transparent 30%)" }} />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-[1.12fr_.88fr] gap-14 items-end">
          <div>
            <div className="mb-8 inline-flex items-center gap-4 rounded-sm border border-white/15 bg-[#0b0d0c]/95 px-4 py-3"><img src="/orakzai-foundation-logo.png" alt="Orakzai Foundation official logo" className="h-16 w-16 object-contain" /><span className="font-mono text-[9px] tracking-[0.22em] uppercase text-[#f5f5f0]">Official identity<br />Orakzai Foundation</span></div>
            <p className="font-mono text-[#d3b56e] text-[10px] tracking-[0.32em] uppercase mb-7">An independent humanitarian initiative</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[5.8rem] leading-[.94] tracking-[-.04em] max-w-4xl">Orakzai <span className="text-[#d3b56e]">Foundation</span></h1>
            <p className="mt-8 text-xl md:text-2xl text-white/75 leading-relaxed max-w-2xl">Building a Stronger and More Equitable Global Community.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="https://www.orakzai.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#d3b56e] text-[#123c31] px-6 py-3 text-sm font-semibold hover:bg-[#0b0d0c] transition-colors">Visit official foundation <ArrowUpRight className="w-4 h-4" /></a>
              <Link href="#mission"><span className="inline-flex items-center px-6 py-3 border border-white/25 text-sm text-white/80 hover:border-[#d3b56e] hover:text-white transition-colors cursor-pointer">Explore the mission</span></Link>
            </div>
          </div>
          <div className="border-l border-[#d3b56e]/40 pl-7 md:pl-10 max-w-md lg:justify-self-end">
            <div className="text-[#d3b56e] font-serif text-6xl leading-none mb-4">“</div>
            <p className="font-serif text-2xl leading-relaxed text-white/85">To support people, strengthen communities, and advance opportunities through humanitarian action and sustainable development.</p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.22em] text-white/45 uppercase">Orakzai Foundation mission</p>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[#0b0d0c]" id="founder">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[.72fr_1.28fr] gap-14 items-start">
          <div className="relative"><img src="/faisal-official-knowledge-panel.jpg" alt="Faisal Orakzai, Founder and Chairman of Orakzai Foundation" className="w-full max-w-md aspect-[4/5] object-cover object-top" /><div className="absolute bottom-4 left-4 right-4 bg-[#050505]/90 backdrop-blur-sm text-white p-4"><p className="font-mono text-[10px] tracking-[.22em] text-[#d3b56e] uppercase">Founder & Chairman</p><p className="font-serif text-2xl mt-1">Faisal Orakzai</p></div></div>
          <div className="pt-2"><SectionLabel>Founder & Chairman</SectionLabel><h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">A personal commitment to service, opportunity and community.</h2><div className="space-y-5 text-[#b6c4bb] leading-[1.85] text-base md:text-lg"><p><Link href="/founder"><a className="text-[#d3b56e] underline underline-offset-4">Muhammad Faisal Orakzai</a></Link> is a Pakistani technology entrepreneur, computer scientist, author and the Founder and Chairman of Orakzai Group. His public work spans software engineering, artificial intelligence, blockchain technology and digital infrastructure.</p><p>He founded Orakzai Foundation as an independent community and humanitarian initiative focused on supporting vulnerable communities and expanding opportunities. His role includes setting the founding vision, representing the Foundation’s purpose and guiding its development around responsible, community-led action.</p><p>The Foundation’s institutional website remains <a className="text-[#d3b56e] underline underline-offset-4" href="https://www.orakzai.org/" target="_blank" rel="noopener noreferrer">orakzai.org</a>. The initiative’s legal registration is pending; this page does not describe it as a formally registered or approved NGO.</p></div><div className="mt-8"><Link href="/founder"><a className="inline-flex items-center gap-2 text-[#d3b56e] font-mono text-[10px] tracking-[.22em] uppercase hover:text-[#b07f20]">Read full founder biography <ArrowUpRight className="w-4 h-4" /></a></Link></div></div>
        </div>
      </section>

      <section id="mission" className="py-20 md:py-28 bg-[#0f1512] border-y border-[#263b31]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-6"><div className="bg-[#050505] text-white p-8 md:p-12"><SectionLabel>Mission</SectionLabel><p className="font-serif text-3xl md:text-4xl leading-tight">To support people, strengthen communities, and advance opportunities through humanitarian action and sustainable development.</p></div><div className="bg-[#0b0d0c] p-8 md:p-12"><SectionLabel>Vision</SectionLabel><p className="font-serif text-3xl md:text-4xl leading-tight text-[#f5f5f0]">A connected, empowered, and resilient global community.</p></div></div>
        <div className="max-w-7xl mx-auto px-6 mt-16"><SectionLabel>About the foundation</SectionLabel><div className="grid lg:grid-cols-2 gap-10 text-[#b6c4bb] text-lg leading-[1.8]"><p>Orakzai Foundation is envisioned as a community and humanitarian initiative: a platform for solidarity, practical support and opportunity. Its work is framed around people and communities, not claims of scale or unverified achievements.</p><p>Its global community vision includes people connected by shared identity, experience and responsibility across the diaspora. The Foundation does not publish invented offices, countries of operation, beneficiary figures, donors or completed programmes on this page.</p></div></div>
      </section>

      <section className="py-20 md:py-28 bg-[#050505]" id="work"><div className="max-w-7xl mx-auto px-6"><SectionLabel>Our work</SectionLabel><div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"><h2 className="font-serif text-4xl md:text-5xl max-w-2xl">Ten areas of service and opportunity.</h2><p className="text-[#9caea3] max-w-sm leading-relaxed">These service areas describe the Foundation’s intended scope. They are not presented as a list of completed programmes or achievements.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-[#c7d8cc] border border-[#263b31]">{services.map(({ icon: Icon, number, title, text }) => <article key={number} className="bg-[#0b0d0c] p-6 min-h-[245px] hover:bg-[#18221d] transition-colors"><div className="flex items-center justify-between mb-8"><Icon className="w-6 h-6 text-[#b89445]" strokeWidth={1.5} /><span className="font-mono text-[10px] text-[#9aafa3]">{number}</span></div><h3 className="font-serif text-xl leading-tight mb-4 text-[#f5f5f0]">{title}</h3><p className="text-sm leading-relaxed text-[#aab8b0]">{text}</p></article>)}</div></div></section>

      <section className="py-20 md:py-28 bg-[#050505] text-white"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16"><div><SectionLabel>Core values</SectionLabel><h2 className="font-serif text-4xl md:text-5xl leading-tight">Dignity first. Community always.</h2><p className="mt-7 text-white/65 text-lg leading-relaxed max-w-xl">The Foundation’s values are the standards it intends to bring to community relationships, programme design, leadership and accountability.</p></div><div className="grid grid-cols-2 gap-3">{["Human dignity", "Community solidarity", "Education", "Equal opportunity", "Accountability", "Sustainable development"].map((value, i) => <div key={value} className="border border-white/15 p-5 flex items-end min-h-[110px] hover:border-[#d3b56e]/70 transition-colors"><span className="font-serif text-xl text-white/85">{String(i + 1).padStart(2, "0")} · {value}</span></div>)}</div></div></section>

      <section className="py-20 md:py-28 bg-[#0b0d0c]" id="leadership"><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[.8fr_1.2fr] gap-16"><div><SectionLabel>Leadership & governance</SectionLabel><h2 className="font-serif text-4xl md:text-5xl leading-tight">Clear roles. Responsible claims.</h2></div><div className="space-y-7 text-[#b6c4bb] text-lg leading-[1.8]"><div className="border-l-2 border-[#b89445] pl-6"><p className="font-mono text-[10px] tracking-[.22em] uppercase text-[#b89445] mb-2">Confirmed role</p><h3 className="font-serif text-2xl text-[#f5f5f0]">Faisal Orakzai — Founder & Chairman</h3><p className="mt-2">Faisal Orakzai is the confirmed founder and chairman named on this founder-led source. His responsibility is to set the founding direction and represent the initiative’s purpose.</p></div><p>No additional directors, trustees, officers or country representatives are listed here unless their roles and biographies are confirmed through the Foundation’s official institutional channels. Proposed or vacant positions should not be read as current appointments.</p></div></div></section>

      <section className="py-20 md:py-28 bg-[#0f1512]" id="official-links"><div className="max-w-7xl mx-auto px-6"><SectionLabel>Official links</SectionLabel><div className="flex flex-col md:flex-row justify-between gap-8 mb-10"><h2 className="font-serif text-4xl md:text-5xl">Continue at the Foundation’s primary website.</h2><p className="text-[#9caea3] max-w-sm leading-relaxed">For the latest institutional information, programmes, leadership updates, reports and contact details, visit orakzai.org.</p></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">{officialLinks.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="group bg-[#0b0d0c] border border-[#263b31] p-5 flex items-center justify-between hover:border-[#b89445] transition-colors"><span className="font-medium text-[#f5f5f0]">{label}</span><ArrowUpRight className="w-4 h-4 text-[#b89445] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></a>)}</div><div className="mt-12 flex flex-wrap items-center gap-5 text-sm"><a href="https://www.orakzai.org/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-[#050505] text-white hover:bg-[#1e5948] transition-colors">Open Orakzai.org <ArrowUpRight className="w-4 h-4" /></a><Link href="/contact"><a className="text-[#d3b56e] underline underline-offset-4">Contact Faisal Orakzai</a></Link></div></div></section>

      <section className="py-20 bg-[#050505] border-t border-[#263b31]"><div className="max-w-4xl mx-auto px-6 text-center"><p className="font-mono text-[10px] tracking-[.28em] text-[#b89445] uppercase mb-5">A founder’s initiative</p><h2 className="font-serif text-4xl md:text-5xl text-[#f5f5f0]">From personal conviction to shared opportunity.</h2><p className="mt-6 text-[#aab8b0] text-lg leading-relaxed">Orakzai Foundation is presented here as an independent humanitarian initiative. For institutional updates and the Foundation’s own official voice, visit <a className="text-[#d3b56e] underline underline-offset-4" href="https://www.orakzai.org/" target="_blank" rel="noopener noreferrer">orakzai.org</a>.</p></div></section>
    </div>
  );
}
