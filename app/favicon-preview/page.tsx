import type { Metadata } from "next";

export const metadata: Metadata = { title: "Favicon preview | A.R. ASCENDANCY", robots: { index: false, follow: false } };

/* Client decision, 18 Dec: the dark favicon (logo gold #D6C1A3 on brown #4A3434), square with no border. */
export default function FaviconPreview() {
  const sizes = [256, 64, 32, 16];
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-brown">
      <h1 className="display text-[2.4rem]">Favicon: final version</h1>
      <p className="copy mt-4 max-w-xl">Your gold logo on brown, square and without a light border, as chosen in our call on 18 December. Below at different sizes; the smallest is how it looks in a browser tab.</p>
      <div className="mt-10 flex flex-wrap items-end gap-10">
        {sizes.map((s) => (
          <figure key={s} className="text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/favicon.svg?v=3" width={s} height={s} alt={`Favicon ${s}px`} />
            <figcaption className="mt-3 text-sm">{s} px</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-12 inline-flex items-center gap-2 rounded-t-lg bg-[#DEE1E6] px-4 py-2 text-sm text-[#333]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/favicon.svg?v=3" width={16} height={16} alt="" /> A.R. ASCENDANCY
      </div>
      <div className="mt-6 inline-flex items-center gap-2 rounded-t-lg bg-[#35363A] px-4 py-2 text-sm text-white ml-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/favicon.svg?v=3" width={16} height={16} alt="" /> A.R. ASCENDANCY
      </div>
      <p className="mt-3 text-sm">Browser tab, light and dark mode</p>
    </main>
  );
}
