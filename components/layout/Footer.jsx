"use client";
import { useEffect, useRef } from "react";
import { EMAIL, NAV_LINKS } from "@/data/navigation";
import { scrollToSection } from "@/lib/scroll";
import { clamp } from "@/lib/math";

// gold line art: a villa, an arch, a tower and planting on one ground line
const GOLD = [
    "M0 259H1200",
    "M90 260V170H330V260", "M70 170H350V156H70Z", "M140 156V96H300V156", "M122 96H318V82H122Z",
    "M470 260V130A130 130 0 0 1 730 130V260", "M505 260V135A95 95 0 0 1 695 135V260", "M565 260V175H635V260",
    "M870 260V40H1010V260", "M856 40H1024", "M1010 120H1110V260",
    "M115 260V195H185V260M215 260V195H305V260M165 156V115H280V156", "M900 70H980M900 110H980M900 150H980M900 190H980M915 260V220H965V260",
];
const SAGE = [
    "M40 260C40 220 30 190 45 150M45 205C20 195 15 175 18 165C38 170 46 185 45 205M43 180C65 170 70 150 68 140C50 145 42 160 43 180",
    "M400 260V180M400 225L375 200M400 205L425 180M400 180C370 175 370 135 400 125C430 135 430 175 400 180",
    "M800 260V165M800 215L778 192M800 195L822 172M800 165C765 158 768 115 800 105C832 115 835 158 800 165",
    "M1150 260C1150 215 1160 180 1145 140M1148 200C1170 190 1180 170 1176 158C1158 165 1150 180 1148 200M1150 170C1128 160 1122 142 1124 132C1140 138 1150 150 1150 170",
];

export default function Footer() {
    const root = useRef(null);

    useEffect(() => {
        const el = root.current;
        const lines = [...el.querySelectorAll("[data-draw]")], letters = [...el.querySelectorAll("[data-letter]")];
        let raf, now = 0;

        const draw = () => {
            raf = requestAnimationFrame(draw);
            const box = el.getBoundingClientRect();
            if (box.top > innerHeight) return void (now = 0);
            now += (clamp((innerHeight - box.top) / box.height) - now) * 0.08;
            lines.forEach((line, i) => {
                line.style.strokeDashoffset = 1 - clamp((now - 0.2 - (i / lines.length) * 0.35) / 0.4);
            });
            letters.forEach((letter, i) => {
                // letters swing up from the floor, one after another
                const t = clamp((now - 0.45 - i * 0.04) / 0.28), k = 1 - (1 - t) ** 3;
                letter.style.transform = `translateY(${(1 - k) * 100}%) rotateX(${(1 - k) * -90}deg)`;
            });
        };
        draw();
        return () => cancelAnimationFrame(raf);
    }, []);

    const go = (e, href) => { e.preventDefault(); scrollToSection(href); };

    return (
        <footer ref={root} className="relative flex min-h-svh flex-col justify-between gap-4 overflow-hidden bg-green px-[4vw] pb-4 pt-24 text-cream">
            <style>{`@font-face { font-family: FashionNorsa; src: url(/fonts/FashionNorsa.ttf) format(truetype); font-display: swap; }`}</style>

            <div className="relative flex flex-wrap justify-between gap-8">
                <p className="max-w-[18ch] font-serif text-[clamp(1.6rem,3vw,3rem)] leading-[1.15]">Come and see what we are building.</p>
                <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-12 gap-y-3">
                    {NAV_LINKS.map((link) => (
                        <a key={link.label} href={link.href} onClick={(e) => go(e, link.href)} className="group text-[0.8rem] uppercase tracking-[0.25em]">
                            {link.label}<span className="block h-px w-0 bg-[#f5cb8a] transition-[width] duration-500 group-hover:w-full" />
                        </a>
                    ))}
                </nav>
                <a href={`mailto:${EMAIL}`} className="self-start rounded-full border border-cream/40 px-7 py-4 text-[0.85rem] transition-colors hover:bg-cream hover:text-green">{EMAIL}</a>
            </div>

            <div className="relative">
                <svg viewBox="0 0 1200 262" fill="none" strokeWidth="1.3" className="mx-auto block h-[24vh] w-full" aria-hidden="true">
                    {[[GOLD, "#f5cb8a"], [SAGE, "#93bd91"]].flatMap(([set, color]) => set.map((d) => (
                        <path key={d} data-draw d={d} stroke={color} pathLength="1" strokeDasharray="1 1" strokeDashoffset="1" />
                    )))}
                </svg>
                <div aria-label="DHIMAHI" role="img" className="flex justify-between overflow-hidden text-[min(17vw,27vh)] leading-[1.05] [font-family:FashionNorsa,serif] [perspective:900px]">
                    {[..."DHIMAHI"].map((c, i) => (
                        <span key={i} aria-hidden="true" className="inline-block">
                            <span data-letter className="inline-block origin-bottom will-change-transform">{c}</span>
                        </span>
                    ))}
                </div>
            </div>

            <div className="relative flex flex-wrap justify-between gap-4 border-t border-cream/20 pt-3 text-[0.75rem] opacity-70">
                <span>© 2026 Dhimahi</span>
                <a href="#" onClick={(e) => go(e, "#")}>Back to top ↑</a>
            </div>
        </footer>
    );
}
