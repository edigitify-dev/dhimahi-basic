"use client";
import { useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/math";
import { Marcellus } from "next/font/google";

// PLACEHOLDER CONTENT: replace with real client details before going live
const STATS = [
    [18, "+", "Years of building"],
    [64, "", "Projects completed"],
    [1200, "+", "Families moved in"],
    [2.4, "M", "Sq. ft. delivered"],
];
const STEPS = [
    ["Listen", "We walk the site with you and learn how you want to live or work there."],
    ["Design", "Architects shape plans around light, airflow and privacy."],
    ["Build", "Site teams work to stage-wise quality checks, with regular progress updates."],
    ["Hand over", "A guided walkthrough, your documents and a year of after-care."],
];
const VOICES = [
    ["The courtyard is where our evenings happen now. It feels planned for us.", "Sample client A", "Homeowner"],
    ["Updates were clear at every stage, so we never had to chase anyone.", "Sample client B", "Apartment buyer"],
    ["Our team noticed the daylight first. The office is a calmer place to work.", "Sample client C", "Commercial tenant"],
];
const heading = Marcellus({ subsets: ["latin"], weight: "400" });
const font = `font-normal ${heading.className}`;
const glide = "transition-all duration-1000 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none";

function useSeen() {
    const ref = useRef(null);
    const [seen, setSeen] = useState(false);
    useEffect(() => {
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setSeen(true); io.disconnect(); }
        }, { threshold: 0.3 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);
    return [ref, seen];
}

function Stat({ value, suffix, label, delay }) {
    const [ref, seen] = useSeen();
    const [n, setN] = useState(0);
    useEffect(() => {
        if (!seen) return;
        let raf, start;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const tick = (t) => {
            start ??= t;
            const p = still ? 1 : clamp((t - start - delay) / 1800);
            setN(value * (1 - (1 - p) ** 4));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [seen, value, delay]);
    return (
        <div ref={ref} className="rounded-t-full border border-green/20 px-4 pb-8 pt-16 text-center">
            <p className={`${font} text-[clamp(2.4rem,5vw,4.5rem)] tabular-nums`}>
                {n.toLocaleString("en-IN", { maximumFractionDigits: value % 1 ? 1 : 0, minimumFractionDigits: value % 1 ? 1 : 0 })}{suffix}
            </p>
            <p className="mt-2">{label}</p>
        </div>
    );
}

export default function AboutDetails() {
    const list = useRef(null);
    const line = useRef(null);
    const [head, shown] = useSeen();
    const [voice, setVoice] = useState(0);

    // the gold line follows the reader down the steps
    useEffect(() => {
        const draw = () => {
            const box = list.current.getBoundingClientRect();
            line.current.style.transform = `scaleY(${clamp((innerHeight * 0.7 - box.top) / box.height)})`;
        };
        draw();
        addEventListener("scroll", draw, { passive: true });
        addEventListener("resize", draw);
        return () => { removeEventListener("scroll", draw); removeEventListener("resize", draw); };
    }, []);

    return (
        <section className="bg-cream px-[7vw] py-[14vh] text-green">
            <div ref={head} className="overflow-hidden pb-2">
                <h2 className={`${font} ${glide} text-[clamp(2.4rem,6vw,6rem)] leading-[1.08] ${shown ? "translate-y-0" : "translate-y-full"}`}>
                    Built on trust,<br />measured in years
                </h2>
            </div>

            <div className="mt-[8vh] grid grid-cols-2 gap-4 lg:grid-cols-4">
                {STATS.map(([value, suffix, label], i) => (
                    <Stat key={label} value={value} suffix={suffix} label={label} delay={i * 150} />
                ))}
            </div>

            <div className="mt-[16vh] grid gap-12 md:grid-cols-[1fr_1.2fr]">
                <h3 className={`${font} self-start text-[clamp(2rem,4vw,3.75rem)] md:sticky md:top-32`}>How a home takes shape</h3>
                <ol ref={list} className="relative border-l border-green/15">
                    <span ref={line} className="absolute -left-px top-0 h-full w-0.5 origin-top bg-[#f5cb8a]" />
                    {STEPS.map(([title, text]) => (
                        <li key={title} className="group pb-16 pl-10 last:pb-0">
                            <h4 className={`${font} text-3xl transition-transform duration-500 group-hover:translate-x-2`}>{title}</h4>
                            <p className="mt-3 max-w-[40ch] text-lg leading-[1.8]">{text}</p>
                        </li>
                    ))}
                </ol>
            </div>

            <div className="mt-[16vh] rounded-t-[50vw] bg-green px-[6vw] pb-16 pt-24 text-center text-cream md:rounded-t-[20rem]">
                <div className="grid" aria-live="polite">
                    {VOICES.map(([quote, name, role], i) => (
                        <figure key={name} aria-hidden={i !== voice} className={`[grid-area:1/1] ${glide} ${i === voice ? "opacity-100 blur-0" : "pointer-events-none translate-y-6 opacity-0 blur-sm"}`}>
                            <blockquote className={`${font} mx-auto max-w-[24ch] text-[clamp(1.8rem,3.5vw,3.25rem)] leading-[1.3]`}>“{quote}”</blockquote>
                            <figcaption className="mt-8">{name}, {role.toLowerCase()}</figcaption>
                        </figure>
                    ))}
                </div>
                <div className="mt-10 flex justify-center gap-3">
                    {VOICES.map(([, name], i) => (
                        <button key={name} type="button" onClick={() => setVoice(i)} aria-label={`Show quote from ${name}`} aria-pressed={i === voice} className="py-3">
                            <span className={`block h-0.5 ${glide} ${i === voice ? "w-16 bg-[#f5cb8a]" : "w-8 bg-cream/30"}`} />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
}
