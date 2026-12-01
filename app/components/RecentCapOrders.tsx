import Image from "next/image";

/** Recent cap orders (real customer sew-outs). Captions stay descriptive; no invented specs. */
const RECENT_CAP_ORDERS = [
  { title: "Pecuaria Culture Farm", tag: "Ranch Trucker & Side Mesh", image: "/images/cap-logo/pecuaria-culture-farm-ranch-trucker-cap.webp" },
  { title: "Jesus Fe Faith Portrait", tag: "Portrait & Raised Script", image: "/images/cap-logo/jesus-fe-faith-portrait-two-tone-trucker-cap.webp" },
  { title: "The Break Palm Sea", tag: "Crown-to-Brim Floral", image: "/images/cap-logo/the-break-palm-sea-pink-hibiscus-floral-cap-embroidery.webp" },
  { title: "Miami Flamingos Beach", tag: "Scenic Multi-Color Fill", image: "/images/cap-logo/miami-flamingos-palm-beach-scene-aqua-cap-embroidery.webp" },
  { title: "Minnesota Twins Script", tag: "3D Raised Script", image: "/images/cap-logo/minnesota-twins-red-script-cream-cap-embroidery.webp" },
  { title: "Cherry Blossom Sky Blue NY", tag: "Floral & 3D Logo", image: "/images/cap-logo/ny-cherry-blossom-branch-sky-blue-cap-embroidery.webp" },
  { title: "Aqua Sunburst Dolphin", tag: "Sports Mascot", image: "/images/cap-logo/miami-dolphins-sunburst-aqua-navy-cap-embroidery.webp" },
  { title: "Black & White Flame Cap", tag: "3D Puff & All-Over", image: "/images/cap-logo/black-white-flame-nike-swoosh-cap-embroidery.webp" },
  { title: "Hay Poder en el Nombre de Jesus", tag: "Script Lettering", image: "/images/cap-logo/hay-poder-jesus-script-black-cap-embroidery.webp" },
  { title: "Brahman Bull Patch Trucker", tag: "Patch Cap", image: "/images/cap-logo/brahman-bull-patch-trucker-cap-embroidery.webp" },
  { title: "Yeshua Raised Script", tag: "Raised Script", image: "/images/cap-logo/yeshua-raised-script-turquoise-cap-embroidery.webp" },
  { title: "HN Honduras Cap", tag: "Flag & Monogram", image: "/images/cap-logo/hn-honduras-flag-green-cap-embroidery.webp" },
  { title: "Ranch Corral Horse Patch", tag: "Patch Cap", image: "/images/cap-logo/ranch-corral-horse-patch-trucker-cap.webp" },
  { title: "Los Angeles Dandy Club", tag: "Gothic Lettering", image: "/images/cap-logo/los-angeles-dandy-club-gothic-lettering-cap.webp" },
  { title: "Apprentice Script", tag: "Script Lettering", image: "/images/cap-logo/apprentice-script-black-cap-embroidery.webp" },
  { title: "Jon Stan Japan", tag: "Gothic Lettering", image: "/images/cap-logo/jon-stan-japan-green-cap-embroidery.webp" },
];

export default function RecentCapOrders() {
  return (
    <section className="bg-white py-14 lg:py-16" aria-labelledby="recent-cap-orders">
      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        <h2 id="recent-cap-orders" className="font-serif text-2xl font-bold text-navy-950 sm:text-3xl">
          Recent Cap Embroidery Orders
        </h2>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-navy-950/70">
          Real caps stitched from our files: portrait stitch work, scenic fills, crown-to-brim florals, script and gothic
          lettering, raised script, flag monograms, and trucker caps with side-panel embroidery.
        </p>
        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {RECENT_CAP_ORDERS.map((order) => (
            <li key={order.image} className="overflow-hidden rounded-xl border border-navy-950/10 bg-white">
              <div className="relative aspect-square w-full bg-slate-50">
                <Image
                  src={order.image}
                  alt={`${order.title} cap embroidery, ${order.tag.toLowerCase()} digitized by Velora Digitizing`}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="px-3 py-2.5">
                <p className="text-sm font-semibold text-navy-950">{order.title}</p>
                <p className="text-xs text-navy-950/60">{order.tag}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
