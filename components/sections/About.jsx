"use client";
import { useEffect, useRef } from "react";
import { clamp } from "@/lib/math";

// [picture, two heading lines, paragraph]
const SLIDES = [
    ["about", ["Places made", "to last"], "We build places that stay beautiful long after the keys are handed over."],
    ["courtyard-1", ["Every detail", "has a place"], "We develop residential and commercial spaces with care, from the first sketch to the last handle."],
    ["courtyard-2", ["Light, stone", "and timber"], "Honest materials, generous light and calm courtyards, planned around everyday living."],
];
const span = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const LINES = [
    "M20 560V200A180 180 0 0 1 380 200V560",
    "M2 560V200A198 198 0 0 1 398 200V560",
    "M-60 560H460",
];

export default function About() {
    const root = useRef(null);

    useEffect(() => {
        const el = root.current;
        const all = (s) => [...el.querySelectorAll(s)];
        const lines = all("[data-line]"), pictures = all("[data-picture]"), slides = all("[data-slide]"), bars = all("[data-bar]");
        const arch = el.querySelector("[data-arch]");
        let raf, now = null, seen = 0;

        const draw = () => {
            raf = requestAnimationFrame(draw);
            const box = el.getBoundingClientRect(), h = innerHeight;
            if (box.top > h || box.bottom < 0) return void (now = null);
            const target = clamp(-box.top / (box.height - h));
            now = now === null ? target : now + (target - now) * 0.08;
            seen += (clamp((h - box.top) / h) - seen) * 0.07;

            // while the section arrives, the gold lines draw and the arch rises
            lines.forEach((line, i) => (line.style.strokeDashoffset = 1 - ease(span(seen, 0.2 + i * 0.12, 0.85 + i * 0.07))));
            arch.style.clipPath = `inset(${(1 - ease(span(seen, 0.3, 1))) * 100}% 0 0 0)`;

            // turn[i] goes from 0 to 1 as slide i takes over
            const turn = [ease(span(seen, 0.45, 1)), ease(span(now, 0.2, 0.42)), ease(span(now, 0.58, 0.8)), 0];
            pictures.forEach((pic, i) => {
                if (i) pic.style.clipPath = `inset(${(1 - turn[i]) * 100}% 0 0 0 round ${(1 - turn[i]) * 50}% ${(1 - turn[i]) * 50}% 0 0)`;
                pic.firstChild.style.transform = `scale(${1.25 - 0.15 * turn[i] + 0.1 * turn[i + 1]})`;
            });
            slides.forEach((slide, i) => {
                slide.querySelectorAll("[data-rise]").forEach((node, k) => {
                    // the old words leave in the first half, the new ones arrive in the second
                    const inn = ease(span(turn[i], 0.45 + k * 0.1, 0.8 + k * 0.1));
                    const out = ease(span(turn[i + 1], k * 0.08, 0.35 + k * 0.08));
                    node.style.transform = `translateY(${(1 - inn) * 110 - out * 110}%) rotate(${(1 - inn) * 4}deg)`;
                });
            });
            bars.forEach((bar, i) => (bar.style.transform = `scaleX(${clamp(now * 3 - i)})`));
        };
        draw();
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <section ref={root} id="about" className="relative h-[320vh] bg-green text-cream">
            <style>{`@font-face { font-family: FashionNorsa; src: url(/fonts/FashionNorsa.ttf) format(truetype); font-display: swap; }`}</style>
            <div className="sticky top-0 grid h-svh items-center gap-[4vw] overflow-hidden px-[7vw] pb-[4vh] pt-24 md:grid-cols-[1.15fr_1fr]">
                <div className="max-md:order-2">
                    <div className="grid">
                        {SLIDES.map(([name, title, text]) => (
                            <div key={name} data-slide className="[grid-area:1/1]">
                                <h2 className="max-w-none text-[clamp(2.4rem,6vw,7rem)] font-normal leading-[1.08] [font-family:FashionNorsa,serif]">
                                    {title.map((line) => (
                                        <span key={line} className="block overflow-hidden pb-[0.1em]"><span data-rise className="block origin-left whitespace-nowrap">{line}</span></span>
                                    ))}
                                </h2>
                                <div className="mt-[3vh] overflow-hidden"><p data-rise className="max-w-[34ch] text-[clamp(1.1rem,1.5vw,1.4rem)] leading-[1.8]">{text}</p></div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-[5vh] flex w-[min(16rem,60vw)] gap-3" aria-hidden="true">
                        {SLIDES.map(([name]) => (
                            <span key={name} className="h-px flex-1 bg-cream/20"><span data-bar className="block h-full origin-left bg-[#f5cb8a]" style={{ transform: "scaleX(0)" }} /></span>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto aspect-[400/560] h-[min(74svh,52vw*1.4)] max-md:order-1 max-md:h-[40svh]">
                    <svg viewBox="0 0 400 560" fill="none" stroke="#f5cb8a" className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
                        {LINES.map((d) => <path key={d} data-line d={d} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />)}
                    </svg>
                    <div data-arch className="absolute inset-x-[10%] bottom-0 top-[7.15%] overflow-hidden rounded-t-full">
                        {SLIDES.map(([name, title]) => (
                            <div key={name} data-picture className="absolute inset-0 overflow-hidden">
                                <img src={`/images/${name}.webp`} alt={title.join(" ")} className="size-full object-cover" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
