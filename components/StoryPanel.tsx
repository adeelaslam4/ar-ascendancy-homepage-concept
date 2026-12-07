"use client";

import { useEffect, useState } from "react";

/** The picture that stays beside the story on desktop (About page, variant 2).
    It changes with the part of the story being read, and the small timeline under it moves on with the years.
    Each part of the text carries data-scene, data-photo and data-year; this panel only reads them. */
export default function StoryPanel({
  photos,
  years,
  children,
}: {
  photos: { src: string; alt: string }[];
  years: string[];
  /** the line under the picture */
  children?: React.ReactNode;
}) {
  const [photo, setPhoto] = useState(0);
  const [year, setYear] = useState(0);

  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    if (!scenes.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.6; // a stage counts as reached once its heading is well inside the screen
      let cur = scenes[0];
      for (const s of scenes) if (s.getBoundingClientRect().top <= line) cur = s;
      setPhoto(Number(cur.dataset.photo ?? 0));
      setYear(Number(cur.dataset.year ?? 0));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const fill = years.length > 1 ? (year / (years.length - 1)) * 100 : 0;

  return (
    <div className="ab2-stack">
      <div className="mat is-visible">
        <div className="frame ratio">
          {photos.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={p.src}
              alt={i === photo ? p.alt : ""}
              aria-hidden={i !== photo}
              className={i === photo ? "is-on" : undefined}
              loading="eager" // all four are ready, so the change is immediate
            />
          ))}
        </div>
      </div>
      <ol className="ab2-timeline" aria-hidden="true" style={{ ["--fill" as string]: `${fill}%` }}>
        {years.map((y, i) => (
          <li
            key={y}
            className={`${i === 0 ? "is-first " : i === years.length - 1 ? "is-last " : ""}${i === year ? "is-now" : i < year ? "is-past" : ""}`}
            style={{ left: `${years.length > 1 ? (i / (years.length - 1)) * 100 : 0}%` }}
          >
            <span>{y}</span>
          </li>
        ))}
      </ol>
      {children}
    </div>
  );
}
