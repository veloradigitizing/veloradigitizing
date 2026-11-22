/**
 * Original technical diagrams for the service pages. Inline SVG, so they are
 * part of the server-rendered HTML, scale with the layout and follow the
 * site colors. Each diagram has a <title>/<desc> for screen readers and a
 * short written explanation next to it.
 */

import type { ReactElement, ReactNode } from "react";

type DiagramKind = "cap" | "3d-puff" | "applique" | "patches";

const NAVY = "#0b1b3a";
const BRAND = "#2563eb";
const MUTED = "#94a3b8";
const LIGHT = "#e2e8f0";
const FABRIC = "#f1f5f9";

const label = { fontSize: 13, fontFamily: "inherit", fill: NAVY } as const;
const small = {
  fontSize: 11,
  fontFamily: "inherit",
  fill: "#475569",
  paintOrder: "stroke",
  stroke: FABRIC,
  strokeWidth: 4,
  strokeLinejoin: "round",
} as const;

function CapDiagram() {
  return (
    <svg viewBox="0 0 520 300" role="img" aria-labelledby="cap-d-title cap-d-desc" className="h-auto w-full">
      <title id="cap-d-title">Cap front sewing area and center-out stitch order</title>
      <desc id="cap-d-desc">
        A six-panel cap front with the center seam in the middle. The logo area sits above the brim, about 2.25 inches
        tall and up to about 4.5 inches wide. Stitching starts at the bottom center, then works out to the left and
        right, then up.
      </desc>
      {/* crown */}
      <path d="M60 230 Q60 40 260 40 Q460 40 460 230 Z" fill={FABRIC} stroke={NAVY} strokeWidth="2" />
      {/* brim */}
      <path d="M40 230 Q260 290 480 230 L470 245 Q260 305 50 245 Z" fill={LIGHT} stroke={NAVY} strokeWidth="2" />
      {/* center seam */}
      <line x1="260" y1="42" x2="260" y2="230" stroke={MUTED} strokeWidth="2" strokeDasharray="6 5" />
      <text x="268" y="70" style={small}>center seam</text>
      {/* sewing field */}
      <rect x="150" y="120" width="220" height="95" rx="6" fill="none" stroke={BRAND} strokeWidth="2" strokeDasharray="8 5" />
      <text x="150" y="112" style={small}>logo area ≈ 2.25 in tall × up to 4.5 in wide</text>
      {/* order arrows */}
      <circle cx="260" cy="195" r="13" fill={BRAND} />
      <text x="260" y="200" textAnchor="middle" style={{ ...label, fill: "#fff", fontWeight: 700 }}>1</text>
      <path d="M245 180 L190 160" stroke={BRAND} strokeWidth="2.5" markerEnd="url(#cap-arrow)" />
      <path d="M275 180 L330 160" stroke={BRAND} strokeWidth="2.5" markerEnd="url(#cap-arrow)" />
      <circle cx="178" cy="152" r="13" fill={BRAND} />
      <text x="178" y="157" textAnchor="middle" style={{ ...label, fill: "#fff", fontWeight: 700 }}>2</text>
      <circle cx="342" cy="152" r="13" fill={BRAND} />
      <text x="342" y="157" textAnchor="middle" style={{ ...label, fill: "#fff", fontWeight: 700 }}>2</text>
      <path d="M260 178 L260 140" stroke={BRAND} strokeWidth="2.5" markerEnd="url(#cap-arrow)" />
      <circle cx="260" cy="130" r="13" fill={BRAND} />
      <text x="260" y="135" textAnchor="middle" style={{ ...label, fill: "#fff", fontWeight: 700 }}>3</text>
      <text x="260" y="275" textAnchor="middle" style={small}>brim</text>
      <defs>
        <marker id="cap-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={BRAND} />
        </marker>
      </defs>
    </svg>
  );
}

function PuffDiagram() {
  return (
    <svg viewBox="0 70 520 200" role="img" aria-labelledby="puff-d-title puff-d-desc" className="h-auto w-full">
      <title id="puff-d-title">Cross-section of a 3D puff embroidery column</title>
      <desc id="puff-d-desc">
        From the bottom: backing, garment fabric, flat embroidery sewn first, then a sheet of foam, then dense satin
        stitches that wrap over the foam and cut it. The foam outside the stitches is torn away, and short end caps close
        the ends of each column.
      </desc>
      {/* backing */}
      <rect x="40" y="215" width="440" height="18" fill={LIGHT} stroke={MUTED} />
      <text x="490" y="228" style={small} textAnchor="end" dx="-6">backing</text>
      {/* fabric */}
      <rect x="40" y="195" width="440" height="20" fill={FABRIC} stroke={NAVY} />
      <text x="46" y="210" style={small}>garment / cap fabric</text>
      {/* flat embroidery (sewn first) */}
      <rect x="60" y="183" width="90" height="12" rx="3" fill={MUTED} />
      <text x="60" y="173" style={small}>1. flat stitches first</text>
      {/* foam */}
      <rect x="180" y="150" width="270" height="45" fill="#fde68a" stroke="#b45309" strokeDasharray="5 4" />
      <text x="320" y="255" style={small} textAnchor="middle">2. foam (yellow, 2–3 mm typical) is placed at the machine stop</text>
      {/* satin over foam */}
      <path d="M230 195 L230 150 Q300 105 370 150 L370 195 Z" fill={BRAND} opacity="0.9" />
      <g stroke="#fff" strokeWidth="1.2" opacity="0.7">
        <line x1="245" y1="195" x2="245" y2="140" />
        <line x1="265" y1="195" x2="265" y2="128" />
        <line x1="285" y1="195" x2="285" y2="122" />
        <line x1="305" y1="195" x2="305" y2="121" />
        <line x1="325" y1="195" x2="325" y2="125" />
        <line x1="345" y1="195" x2="345" y2="133" />
      </g>
      <text x="300" y="95" style={label} textAnchor="middle" fontWeight="700">3. dense satin wraps over the foam</text>
      {/* tear-away arrows */}
      <path d="M215 160 L195 120" stroke="#b45309" strokeWidth="2" markerEnd="url(#puff-arrow)" />
      <path d="M405 160 L425 120" stroke="#b45309" strokeWidth="2" markerEnd="url(#puff-arrow)" />
      <text x="430" y="112" style={small}>4. excess foam</text>
      <text x="430" y="126" style={small}>torn away</text>
      <defs>
        <marker id="puff-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#b45309" />
        </marker>
      </defs>
    </svg>
  );
}

function AppliqueDiagram() {
  const panel = (x: number, n: number, title: string, note: string, children: ReactNode) => (
    <g key={n}>
      <rect x={x} y="30" width="150" height="190" rx="10" fill="#fff" stroke={LIGHT} />
      <text x={x + 75} y="52" textAnchor="middle" style={{ ...label, fontWeight: 700 }}>{`${n}. ${title}`}</text>
      {children}
      <text x={x + 75} y="245" textAnchor="middle" style={small}>{note}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 520 260" role="img" aria-labelledby="app-d-title app-d-desc" className="h-auto w-full">
      <title id="app-d-title">The three stitch steps of an applique file</title>
      <desc id="app-d-desc">
        Step one sews a placement line that shows where the fabric goes, then the machine stops. Step two sews a tackdown
        that holds the fabric, then the machine stops so the extra fabric can be trimmed. Step three sews a satin border
        that covers the cut edge.
      </desc>
      {panel(15, 1, "Placement", "machine stops → lay fabric",
        <path d="M45 190 L90 80 L135 190 Z M68 150 L112 150" fill="none" stroke={NAVY} strokeWidth="2" strokeDasharray="4 4" />)}
      {panel(185, 2, "Tackdown", "machine stops → trim fabric",
        <>
          <path d="M210 195 L260 75 L310 195 Z" fill="#fecaca" opacity="0.8" />
          <path d="M215 190 L260 80 L305 190 Z" fill="none" stroke="#b91c1c" strokeWidth="2" strokeDasharray="2 3" />
        </>)}
      {panel(355, 3, "Satin border", "border covers the raw edge",
        <>
          <path d="M385 190 L430 80 L475 190 Z" fill="#fecaca" />
          <path d="M385 190 L430 80 L475 190 Z" fill="none" stroke={BRAND} strokeWidth="7" strokeLinejoin="round" />
        </>)}
    </svg>
  );
}

function PatchDiagram() {
  return (
    <svg viewBox="0 0 520 250" role="img" aria-labelledby="patch-d-title patch-d-desc" className="h-auto w-full">
      <title id="patch-d-title">Patch edge types: merrowed, satin border and hot-cut</title>
      <desc id="patch-d-desc">
        A merrowed edge is a thick overlock stitch wrapped around the outside of the patch and suits simple shapes such
        as circles and rectangles. A satin border is stitched as part of the design and the patch is cut just outside
        it, so it can follow detailed shapes. A hot-cut edge has no border; the fabric is heat-sealed at the cut line.
      </desc>
      {/* merrowed */}
      <circle cx="95" cy="110" r="62" fill={FABRIC} />
      <circle cx="95" cy="110" r="62" fill="none" stroke={NAVY} strokeWidth="12" strokeDasharray="3 2" />
      <text x="95" y="200" textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Merrowed</text>
      <text x="95" y="218" textAnchor="middle" style={small}>wrapped overlock edge,</text>
      <text x="95" y="232" textAnchor="middle" style={small}>simple shapes</text>
      {/* satin border */}
      <path d="M210 60 L260 45 L310 60 L320 110 L290 165 L230 165 L200 110 Z" fill={FABRIC} stroke={BRAND} strokeWidth="8" strokeLinejoin="round" />
      <text x="260" y="200" textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Satin border</text>
      <text x="260" y="218" textAnchor="middle" style={small}>stitched in the design,</text>
      <text x="260" y="232" textAnchor="middle" style={small}>cut just outside it</text>
      {/* hot cut */}
      <path d="M375 60 L425 45 L475 60 L485 110 L455 165 L395 165 L365 110 Z" fill={FABRIC} stroke={MUTED} strokeWidth="2" strokeDasharray="3 3" />
      <text x="425" y="200" textAnchor="middle" style={{ ...label, fontWeight: 700 }}>Hot-cut</text>
      <text x="425" y="218" textAnchor="middle" style={small}>no border,</text>
      <text x="425" y="232" textAnchor="middle" style={small}>heat-sealed fabric edge</text>
    </svg>
  );
}

const CONTENT: Record<DiagramKind, { title: string; points: string[]; Diagram: () => ReactElement }> = {
  cap: {
    title: "How a Cap Logo Is Laid Out and Stitched",
    points: [
      "The usable area on a cap front is small: about 2.25 inches tall above the brim and up to about 4.5 inches wide, depending on the cap and frame.",
      "On a six-panel cap the center seam runs through the middle of the logo, so letters that cross it need extra underlay to stay level.",
      "The file sews from the bottom center outward, then up. This pushes the fabric away from the middle instead of trapping a bubble, which is what causes gaps and crooked outlines on caps.",
    ],
    Diagram: CapDiagram,
  },
  "3d-puff": {
    title: "What a 3D Puff Column Looks Like Inside",
    points: [
      "Flat parts of the design sew first. The machine then stops so foam can be placed over the area that will be raised.",
      "Dense satin columns sew over the foam. The needle perforates the foam along the edges, so the leftover foam tears away cleanly.",
      "Short end caps close the open ends of each column, so foam does not show at the tips of letters.",
    ],
    Diagram: PuffDiagram,
  },
  applique: {
    title: "The Three Steps in Every Applique File",
    points: [
      "Placement line: a single run stitch that shows where the fabric piece goes. The machine stops after it.",
      "Tackdown: holds the fabric to the garment. The machine stops again so the extra fabric can be trimmed close to the line.",
      "Satin border: covers the cut edge. Its width is set from the fabric, so frayable fabrics get a wider border.",
    ],
    Diagram: AppliqueDiagram,
  },
  patches: {
    title: "Patch Edge Types Compared",
    points: [
      "Merrowed edge: a thick overlock stitch wrapped around the outside after the patch is cut. It suits circles, ovals and rectangles.",
      "Satin border: stitched as part of the design, then the patch is cut just outside it. It can follow detailed shapes.",
      "Hot-cut edge: no stitched border. The fabric is cut and heat-sealed, which suits woven patches and very detailed outlines.",
    ],
    Diagram: PatchDiagram,
  },
};

export default function ServiceDiagram({ kind }: { kind: DiagramKind }) {
  const { title, points, Diagram } = CONTENT[kind];
  return (
    <section className="bg-white py-14 lg:py-16" aria-labelledby={`diagram-${kind}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-2 lg:px-10">
        <figure className="rounded-2xl border border-navy-950/10 bg-slate-50 p-4 sm:p-6">
          <Diagram />
          <figcaption className="mt-3 text-center text-xs text-navy-950/55">
            Diagram by Velora Digitizing
          </figcaption>
        </figure>
        <div>
          <h2 id={`diagram-${kind}`} className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
            {title}
          </h2>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-[15px] leading-relaxed text-navy-950/75">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
