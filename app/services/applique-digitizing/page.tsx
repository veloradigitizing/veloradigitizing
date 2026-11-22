import Image from "next/image";
import Link from "next/link";
import Hero from "../../components/Hero";
import PricingTable from "../../components/PricingTable";
import ServiceDiagram from "../../components/ServiceDiagram";
import ServiceOrderDetails from "../../components/ServiceOrderDetails";
import servicesBg from "../../images/velora-embroidery-workstation.webp";
import WhyChooseUs from "../../components/WhyChooseUs";
import CTABanner from "../../components/CTABanner";
import { FAQ } from "../../components/FAQ";
import { SectionTag } from "../../components/Hero";
import Icon, { IconName } from "../../components/Icon";
import RelatedServicesNav from "../../components/RelatedServicesNav";

const APPLIQUE_FAQS = [
  {
    question: "What is applique digitizing?",
    answer:
      "Applique digitizing is the process of creating embroidery machine instructions that combine fabric pieces with decorative stitching. The digitizer programs specific stops for placement lines, tackdown stitches to secure the fabric piece, and finishing borders (satin or blanket stitch) to prevent fraying.",
  },
  {
    question: "Do you provide vector cut files for laser or vinyl cutters?",
    answer:
      "Yes. If you use a laser cutter, plotter, or Cricut/Silhouette to pre-cut your applique fabric, we can provide matching vector cut files (AI, SVG, PDF, DXF) aligned with the digitized embroidery placement lines.",
  },
  {
    question: "Which stitch types are used for applique borders?",
    answer:
      "The most common finishing borders are Satin stitch (dense and smooth, ideal for heavy twill and sportswear), E-stitch / Blanket stitch (classic, vintage handcrafted look), and Motif / Zig-zag stitches depending on your design aesthetic.",
  },
  {
    question: "What embroidery machine formats do you deliver?",
    answer:
      "We deliver all major machine formats including DST (commercial standard), PES (Brother/Babylock), JEF (Janome), EXP (Melco/Bernina), VP3 (Husqvarna/Pfaff), and XXX (Singer), along with a complete PDF production sheet.",
  },
  {
    question: "Can I request revisions if something needs adjustment on my machine?",
    answer:
      "Yes. Basic includes one revision, Standard includes three, and Rush includes unlimited revisions. Include a sew-out photo, applique material and cutting method when requesting an adjustment.",
  },
  {
    question: "How do I order or get a quote for applique digitizing?",
    answer:
      "You can send your artwork through our Contact page or WhatsApp with your required dimensions, target garment type, and preferred machine format. We will review your design and provide a prompt quote.",
  },
  {
    question: "Can I digitize applique for free, or do I need a service?",
    answer:
      "You can. Free digitizing software can build the three layers yourself: a running-stitch placement line, a tackdown, and a satin or blanket cover border. The parts that usually take several test sew-outs are the offset between tackdown and border, border width on your fabric, and stop placement for in-hoop trimming versus pre-cut pieces. Our applique embroidery digitizing guide explains each step; a digitized file from us is for when you want it production-ready without testing.",
  },
  {
    question: "Which software do you use for applique digitizing?",
    answer:
      "We digitize manually in professional embroidery software rather than with auto-conversion, but the software is not what you receive. The delivered file contains the placement line, a programmed stop for fabric laydown, the tackdown, the cover border and any interior detail, exported to your machine's format (DST, PES, JEF, EXP, VP3, XXX) with a PDF production sheet and, on request, a vector cut file for your cutter.",
  },
];

const APPLIQUE_USE_CASES: {
  title: string;
  desc: string;
  icon: IconName;
  tag: string;
}[] = [
  {
    title: "Sports Jerseys & Tackle Twill",
    desc: "Heavy-duty tackle twill numbers and letters digitized with precise zig-zag or satin tackdown for hockey, baseball, football, and basketball jerseys.",
    icon: "award",
    tag: "Jerseys & Uniforms",
  },
  {
    title: "Varsity & Bomber Jackets",
    desc: "Large multi-layered felt and twill chest emblems, mascots, and back logos digitized to minimize overall stitch count while keeping a bold texture.",
    icon: "badge",
    tag: "Jackets & Outerwear",
  },
  {
    title: "Hoodies & Sweatshirts",
    desc: "Soft-hand applique embroidery for collegiate hoodies, streetwear brands, and lifestyle apparel that drape comfortably without stiff embroidery puckering.",
    icon: "shirt-logo",
    tag: "Fleece & Streetwear",
  },
  {
    title: "Custom Patches & Emblems",
    desc: "Clean applique patches with twill base fabrics and clean merrow or satin finished borders for clubs, schools, uniforms, and corporate merch.",
    icon: "sticker",
    tag: "Patches & Emblems",
  },
];

const APPLIQUE_SHOWCASE_SAMPLES = [
  {
    title: "Varsity Collegiate Letter 'A'",
    type: "Felt & Tackle Twill Applique",
    desc: "Single-stop placement line with heavy satin border seal calibrated for wool letterman varsity jackets.",
    image: "/images/applique-design/varsity-letter-a-applique-embroidery-digitizing-dst.webp",
    specs: "Height: 4.50\" · Tajima DST · 5,620 Stitches",
  },
  {
    title: "Cougars Athletic Team Mascot",
    type: "Multi-Color Sports Jersey",
    desc: "Precision zig-zag tackdown holding multi-layer athletic twill, sequenced for high-speed uniform production.",
    image: "/images/applique-design/cougars-sports-team-applique-embroidery-digitizing-dst.webp",
    specs: "Width: 7.20\" · Brother PES · 9,840 Stitches",
  },
  {
    title: "Script Lettering Tackle Twill",
    type: "Athletic Script Emblem",
    desc: "Pre-cut twill sequence with laser-aligned vector boundaries and reinforced corner tackdowns.",
    image: "/images/twill-patch/broncos-script-lettering-twill-patch.webp",
    specs: "Width: 9.00\" · Barudan DST · 11,400 Stitches",
  },
  {
    title: "Layered Flag Applique Patch",
    type: "Multi-Fabric Twill Shield",
    desc: "Twill fabric foundation combined with top embroidery fills, cutting stitch count by 65% compared to full embroidery.",
    image: "/images/twill-patch/american-flag-twill-patch.webp",
    specs: "Size: 3.5\" x 2.25\" · Tajima DST · 4,890 Stitches",
  },
];

const APPLIQUE_STEPS = [
  {
    step: "01",
    title: "Placement Line (Running Stitch)",
    desc: "The machine stitches an outline directly onto the base garment to show the operator exactly where to place the applique fabric piece.",
  },
  {
    step: "02",
    title: "Machine Stop & Material Laydown",
    desc: "A planned machine stop command allows the operator to lay down the pre-cut fabric or raw material over the stitched placement guide.",
  },
  {
    step: "03",
    title: "Tackdown Stitch",
    desc: "A running or light zig-zag stitch sews over the fabric edge to lock it firmly in place before final finishing. (If trimming in place, excess is trimmed here).",
  },
  {
    step: "04",
    title: "Cover Border & Detail Embroidery",
    desc: "A solid satin border or blanket stitch covers the raw edges cleanly, followed by any interior embroidery lettering, shading, or accents.",
  },
];

const WHY_CHOOSE_ITEMS = [
  { icon: "award" as const, title: "Clean Tackdown Sequencing" },
  { icon: "rocket" as const, title: "Fast Turnaround" },
  { icon: "refresh" as const, title: "Free Revisions" },
  { icon: "sliders" as const, title: "Laser-Cut Alignment" },
  { icon: "headset" as const, title: "Responsive Support" },
  { icon: "shield" as const, title: "Tested Stitch Quality" },
];

export default function AppliqueDigitizingPage() {
  return (
    <>
      {/* 1. Hero Section (H1) */}
      <Hero
        eyebrow="Specialized Embroidery Service"
        titleLines={[
          { text: "Applique Digitizing" },
          { text: "Services", accent: true },
        ]}
        description="Applique embroidery digitizing for jerseys, varsity jackets, hoodies and patches. Every file is sequenced in three layers: a placement line, a tackdown stitch, then a cover border of about 3.5 to 5 mm that hides the cut edge. Delivered in all machine formats, with a vector cut file included on request."
        bgImage={servicesBg}
        imageLabel="Professional applique embroidery digitizing workspace"
        breadcrumbCurrent="Applique Digitizing"
        features={[
          { icon: "scissors", title: "Clean Tackdown", sub: "Engineered placement & tackdown" },
          { icon: "layers", title: "All Formats", sub: "DST, PES, JEF, EXP & vector cut files" },
          { icon: "refresh", title: "Included Revisions", sub: "Allowance depends on your plan" },
          { icon: "tag", title: "Free Quote", sub: "Send artwork for free review" },
        ]}
      />

      {/* 2. What Is Applique Digitizing & Overview */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionTag
                eyebrow="Topical Authority"
                title="What Is Applique Digitizing?"
                center={false}
              />
              <p className="mt-6 text-base leading-relaxed text-navy-950/80">
                Applique digitizing is the specialized technique of turning artwork into embroidery files that incorporate pre-cut or trimmed fabric pieces rather than filling entire large areas with solid thread.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-950/70">
                By replacing heavy blocks of hundreds of thousands of stitches with twill, felt, or printed fabrics, applique produces lighter, more flexible garments, prevents fabric puckering, and creates the distinctive, bold look popular on sports jerseys, collegiate apparel, and varsity jackets.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-950/70">
                Want to understand or try the process yourself first? Read the{" "}
                <Link href="/blog/applique-embroidery-digitizing-guide" className="font-semibold text-brand-700 underline underline-offset-4">
                  applique embroidery digitizing guide
                </Link>{" "}
                for placement, tackdown and cut-line details.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                  Tackle Twill
                </span>
                <span className="rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                  Pre-Cut Laser Alignment
                </span>
                <span className="rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                  Trim-in-Place Ready
                </span>
                <span className="rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                  Reduced Stitch Count
                </span>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-navy-950/10 bg-navy-50/50 p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-navy-950">
                Custom Applique Digitizing for Apparel & Embroidery
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-navy-950/70">
                A poorly digitized applique file leads to misaligned fabric edges, fraying threads, and needle jams. At Velora Digitizing, every applique file is mapped with calculated offsets so your borders cover the raw fabric edges without distortion.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Precise placement outlines for single and multi-layer fabric applique.",
                  "Appropriate pull-compensation tailored to stretch and heavy garments.",
                  "Clean programmed stops (Color changes) for seamless machine workflow.",
                  "Smooth satin, zig-zag, or blanket stitch edge encapsulation.",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-navy-950/80">
                    <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Applique Digitizing Process */}
      <section className="bg-slate-50/70 py-16 lg:py-24 border-y border-navy-950/5">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTag
            eyebrow="How It Works"
            title="Our Applique Digitizing Process"
            subtitle="How we structure every stitch file for reliable, clean production on your embroidery machines."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPLIQUE_STEPS.map((step) => (
              <div
                key={step.step}
                className="relative rounded-2xl border border-navy-950/10 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-brand-500/30"
              >
                <span className="font-serif text-3xl font-extrabold text-brand-600/30">
                  {step.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-navy-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-950/70">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Applique Digitizing for Caps, Jackets, Jerseys & Patches */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTag
            eyebrow="Applications"
            title="Applique Digitizing for Caps, Jackets, Jerseys & Patches"
            subtitle="Tailored digitizing parameters for different garment types, fabrics, and production methods."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPLIQUE_USE_CASES.map((useCase) => (
              <div
                key={useCase.title}
                className="flex flex-col rounded-2xl border border-navy-950/10 bg-white p-6 shadow-sm transition-all hover:shadow-lg hover:border-brand-500/20"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={useCase.icon} className="h-6 w-6" />
                </div>
                <span className="mt-4 inline-block text-[11px] font-bold uppercase tracking-wider text-brand-600">
                  {useCase.tag}
                </span>
                <h3 className="mt-1 text-base font-bold text-navy-950">
                  {useCase.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-navy-950/70">
                  {useCase.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Machine Formats Delivered */}
      <section className="bg-navy-950 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
            Compatibility
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold sm:text-4xl text-white">
            Applique Embroidery File Formats
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/70">
            Every order includes all standard commercial and home machine formats plus a detailed PDF color production sheet. Vector cut files are also available upon request.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {[
              { format: "DST", desc: "Tajima / Commercial" },
              { format: "PES", desc: "Brother / Babylock" },
              { format: "JEF", desc: "Janome / Elna" },
              { format: "EXP", desc: "Melco / Bernina" },
              { format: "VP3", desc: "Husqvarna / Pfaff" },
              { format: "XXX", desc: "Singer" },
              { format: "AI / SVG", desc: "Laser Cut Paths" },
              { format: "PDF", desc: "Production Sheet" },
            ].map((f) => (
              <div
                key={f.format}
                className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-center backdrop-blur-sm"
              >
                <p className="font-mono text-base font-bold text-brand-300">
                  {f.format}
                </p>
                <p className="text-[11px] font-medium text-slate-300">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Applique & Tackle Twill Sew-Out Showcase */}
      <section className="bg-slate-50 py-16 lg:py-24 border-b border-navy-950/5" aria-labelledby="applique-sewout-title">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTag
            eyebrow="Real Production Proof"
            title="Applique & Tackle Twill Sew-Out Showcase"
            subtitle="Actual stitch-outs on sports team jerseys, varsity jackets, collegiate fleece, and laser-ready tackle twill emblems."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPLIQUE_SHOWCASE_SAMPLES.map((sample) => (
              <div
                key={sample.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-navy-950/10 bg-white shadow-sm transition-all hover:border-brand-600/30 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 flex items-center justify-center p-2">
                  <Image
                    src={sample.image}
                    alt={`${sample.title} - ${sample.type}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 rounded-full bg-navy-950/85 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    {sample.type}
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-sm font-bold text-navy-950 group-hover:text-brand-600">
                      {sample.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-navy-950/70">
                      {sample.desc}
                    </p>
                  </div>
                  <div className="mt-4 border-t border-navy-950/5 pt-3">
                    <span className="font-mono text-[10px] font-medium text-brand-600">
                      {sample.specs}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Technical Applique Production Specs */}
          <div className="mt-14 rounded-2xl border border-navy-950/10 bg-white p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
                  Cut-File &amp; Stitch Standards
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
                  Tackle Twill &amp; Laser Alignment Standards
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-950/75">
                  Every applique file we digitize comes with exact stop commands for fabric laydown, reinforced zig-zag tackdown, and matching 1:1 vector cut files for commercial laser tables and plotters.
                </p>

                <div className="mt-6 flex flex-wrap gap-4 text-xs font-semibold text-navy-950">
                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span>Placement Stitch: 2.5mm Running Run</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span>Tackdown: 2.0mm Zig-Zag</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                    <span>Cover Border: 3.8mm Satin</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-navy-950/10 bg-slate-50 p-6">
                <h4 className="text-sm font-bold text-navy-950">
                  Laser &amp; Machine Operator Specifications:
                </h4>
                <ul className="mt-4 space-y-2.5 text-xs text-navy-950/80">
                  <li className="flex justify-between border-b border-navy-950/5 pb-2">
                    <span className="font-medium text-navy-950/60">Base Fabrics Supported:</span>
                    <span className="font-semibold text-navy-950">Poly Twill, Wool Felt, Distressed Denim</span>
                  </li>
                  <li className="flex justify-between border-b border-navy-950/5 pb-2">
                    <span className="font-medium text-navy-950/60">Vector Cut File Formats:</span>
                    <span className="font-semibold text-navy-950">AI, SVG, PDF, DXF (1:1 Scale Included)</span>
                  </li>
                  <li className="flex justify-between border-b border-navy-950/5 pb-2">
                    <span className="font-medium text-navy-950/60">Trimming Method:</span>
                    <span className="font-semibold text-navy-950">Pre-Cut Laser or In-Hoop Scissors</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="font-medium text-navy-950/60">Stitch Count Savings:</span>
                    <span className="font-semibold text-brand-600">60% to 80% vs solid embroidery fill</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/portfolio?category=applique"
              className="inline-flex items-center gap-2 rounded-lg border border-navy-950/15 bg-white px-6 py-3 text-sm font-semibold text-navy-950 shadow-sm transition-all hover:border-brand-600 hover:text-brand-600"
            >
              EXPLORE FULL APPLIQUE PORTFOLIO
              <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Why Choose Velora Digitizing */}
      <WhyChooseUs
        eyebrow="Why Choose Velora"
        title="Why Choose Velora Digitizing?"
        items={WHY_CHOOSE_ITEMS}
      />

      {/* 8. Frequently Asked Questions */}
      <ServiceOrderDetails kind="applique" />
      <ServiceDiagram kind="applique" />
      <PricingTable
        title="Applique Digitizing Prices"
        compact={{
          recommended: "Standard",
          note: "Most applique jobs, such as jersey numbers, varsity letters and large text, fit the Standard plan at $12.99 (up to 15,000 stitches). A small applique name under 5,000 stitches fits Basic, and a jacket-back applique over 15,000 stitches goes on Rush.",
        }}
      />

      <FAQ
        items={APPLIQUE_FAQS}
        title="Frequently Asked Questions"
        subtitle="Common questions about our custom applique digitizing services."
      />

      <RelatedServicesNav currentSlug="applique-digitizing" />

      {/* 9. Get a Quote for Applique Digitizing (CTA) */}
      <CTABanner
        title="Send Your Applique Design for a Quote"
        subtitle="Tell us the fabric, size and how you cut the pieces, and we confirm the plan before we start."
      />
    </>
  );
}
