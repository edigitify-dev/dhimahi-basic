"use client";
import { useEffect, useRef } from "react";
import { Mulish } from "next/font/google";
import { PROJECTS } from "@/data/projects";
import { scrollToSection } from "@/lib/scroll";
import { clamp } from "@/lib/math";
import Vines from "@/components/ui/Vines";

const font = Mulish({ subsets: ["latin"] });
const src = (name) => `/images/${name}.webp`;
const LAYER = "absolute inset-0 size-full";
const IMG = `${LAYER} object-cover`;
const MASK = "block overflow-hidden";
const RISE = "block will-change-transform";
const WORD = "[font-family:FashionNorsa,serif] absolute top-1/2 whitespace-nowrap text-[clamp(1.1rem,2.6vw,2.8rem)] will-change-transform";

// Timeline, measured in screen heights of scrolling
const span = (p, from, to) => clamp((p - from) / (to - from));
const ease = (t) => t * t * (3 - 2 * t);
const GALLERY = [3.1, 5.7];
const START = PROJECTS.map((_, n) => (n ? 5.8 + (n - 1) * 1.7 : 0));
const OUTRO = START[START.length - 1] + 1.8;
const END = OUTRO + 1.7;
const THUMBS = Array.from({ length: 8 }, (_, i) => PROJECTS[i % PROJECTS.length].img);

export default function Projects() {
    const root = useRef(null);

    useEffect(() => {
        const el = root.current;
        const all = (key) => [...el.querySelectorAll(`[data-${key}]`)];
        const words = all("word"), thumbs = all("thumb"), slides = all("slide"), gallery = all("gallery");
        const shades = all("shade"), marks = all("mark"), blurs = all("blur"), lines = all("line");
        const [hero] = all("hero"), [index] = all("index"), [outro] = all("outro");
        const rise = (node, t) => {
            const items = node.querySelectorAll("[data-rise]");
            items.forEach((r, i) => {
                r.style.transform = `translateY(${(1 - ease(clamp(t * 1.4 - (i / items.length) * 0.4))) * 110}%)`;
            });
        };
        let raf, last = "", now = null;

        const draw = () => {
            raf = requestAnimationFrame(draw);
            const box = el.getBoundingClientRect();
            const w = el.clientWidth, h = innerHeight;
            if (box.top > h || box.bottom < 0) return void (now = null);
            const target = -box.top / h;
            // glide towards the scroll position instead of jumping to it
            now = now === null || Math.abs(target - now) < 0.001 ? target : now + (target - now) * 0.12;
            const key = `${now}|${w}|${h}`;
            if (key === last) return;
            last = key;
            const p = now;

            // 1. a slit opens between the words, then the image grows to full screen
            const open = ease(span(p, 0.05, 0.45));
            const grow = ease(span(p, 0.9, 2.3));
            const small = w < 768 ? 0.14 : 0.07;
            const scale = 0.17 + 0.83 * grow;
            const cut = ((1 - (small * open) / 0.17) / 2) * (1 - grow);
            hero.style.transform = `scale(${scale})`;
            hero.style.clipPath = `inset(0 ${cut * 100}%)`;
            hero.style.opacity = open > 0 ? 1 : 0;
            const half = (w * scale * (1 - 2 * cut)) / 2 + w * 0.028;
            words.forEach((node, i) => {
                node.style.transform = `translate(${(i ? 1 : -1) * half}px, -50%)`;
                // letters drop out one by one, outermost first
                const chars = node.querySelectorAll("[data-char]");
                chars.forEach((c, n) => {
                    const j = i ? chars.length - 1 - n : n;
                    c.style.transform = `translateY(${ease(span(scale, 0.45 + j * 0.045, 0.65 + j * 0.045)) * 110}%)`;
                });
            });
            // first four sit above the image, last four below; they appear from the centre outwards
            thumbs.forEach((node, i) => {
                const dir = i < 4 ? -1 : 1;
                const k = i < 4 ? 3 - i : i - 4; // 0 = closest to the image
                const y = (h * scale) / 2 + h * (0.08 + k * 0.14);
                node.style.transform = `translateY(${dir * y}px)`;
                node.style.opacity = span(p, 0.4 + k * 0.1, 0.55 + k * 0.1);
            });

            // 2. each project covers the last one from the right
            slides.forEach((slide, n) => {
                const from = START[n];
                if (n) {
                    const x = ease(span(p, from, from + 1));
                    slide.style.transform = `translateX(${(1 - x) * 100}%)`;
                    slide.style.visibility = x > 0 ? "visible" : "hidden";
                }
                rise(slide, span(p, n ? from + 0.6 : 2.2, n ? from + 1.25 : 2.9));
            });

            shades[0].style.opacity = span(p, 2.1, 2.7);

            // 3. first image blurs and tall images travel up over it
            blurs.forEach((node) => {
                node.style.opacity = span(p, GALLERY[0], GALLERY[0] + 0.5);
            });
            gallery.forEach((node, i) => {
                const t = span(p, ...GALLERY) * (1 + (gallery.length - 1) * 0.6) - i * 0.6;
                node.style.transform = `translateY(${h - clamp(t) * (h + node.offsetHeight)}px)`;
            });

            const active = START.reduce((a, from, n) => (p >= from + 0.5 ? n : a), 0);
            marks.forEach((m, n) => (m.dataset.on = n === active));
            index.style.opacity = span(p, 2.3, 2.7);

            // 4. closing panel
            const o = ease(span(p, OUTRO, OUTRO + 1));
            outro.style.transform = `translateX(${(1 - o) * 100}%)`;
            outro.style.visibility = o > 0 ? "visible" : "hidden";
            lines.forEach((l, i) => {
                l.style.transform = `translateY(${(1 - ease(span(p, OUTRO + 0.7 + i * 0.12, OUTRO + 1.2 + i * 0.12))) * 110}%)`;
            });

            // tells the header to stay transparent over the dark screens
            el.dataset.dark = box.top <= 90 && box.bottom > 90;
            // the header only checks on scroll, and this animation can finish after scrolling stops
            dispatchEvent(new Event("scroll"));
        };
        draw();
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <section ref={root} id="projects" aria-label="Featured projects" className={`${font.className} relative bg-black text-[#f7f4ee]`} style={{ height: `${(END + 1) * 100}vh` }}>
            <div className="sticky top-0 h-lvh overflow-hidden">
                {/* FashionNorsa: put the font file in public/fonts */}
                <style>{`@font-face { font-family: FashionNorsa; src: url(/fonts/FashionNorsa.otf) format(opentype), url(/fonts/FashionNorsa.ttf) format(truetype); font-display: swap; }`}</style>
                <div className={LAYER}><img className={`${IMG} scale-[1.15] opacity-[0.12] blur-[40px]`} src={src(PROJECTS[0].img)} alt="" /></div>
                {THUMBS.map((name, i) => <img key={i} data-thumb className="absolute left-[46.5%] top-[44%] h-[12%] w-[7%] object-cover brightness-[0.45] max-md:left-[43%] max-md:w-[14%]" src={src(name)} alt="" />)}
                <span data-word className={`${WORD} right-1/2`} aria-label="FEATURED">
                    {[..."FEATURED"].map((c, i) => (
                        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-top leading-[1.3]"><span data-char className={RISE}>{c}</span></span>
                    ))}
                </span>
                <span data-word className={`${WORD} left-1/2`} aria-label="PROJECTS">
                    {[..."PROJECTS"].map((c, i) => (
                        <span key={i} aria-hidden="true" className="inline-block overflow-hidden align-top leading-[1.3]"><span data-char className={RISE}>{c}</span></span>
                    ))}
                </span>

                {PROJECTS.map((p, n) => (
                    <article key={p.img} data-slide className={`${LAYER} overflow-hidden will-change-transform`}>
                        <div {...(n === 0 && { "data-hero": true })} className={`${LAYER} will-change-[transform,clip-path]`}>
                            <img className={IMG} src={src(p.img)} alt={p.name} />
                            {p.gallery && <img data-blur className={`${IMG} scale-[1.08] blur-[18px]`} src={src(p.img)} alt="" />}
                        </div>
                        <div data-shade className={`${LAYER} bg-[image:linear-gradient(to_top,#000a,transparent_50%),linear-gradient(to_right,#0006,transparent_35%)]`} />
                        {p.gallery?.map((g) => <img key={g} data-gallery className="absolute left-1/2 top-0 h-[86%] w-[30vw] object-cover will-change-transform max-md:left-[18vw] max-md:h-[70%] max-md:w-[72vw]" style={{ transform: "translateY(100vh)" }} src={src(g)} alt="" />)}
                        <div className="absolute bottom-[calc(100lvh-100dvh)] left-0 right-[2.5vw] flex items-end justify-between gap-4 max-md:flex-col max-md:items-start">
                            <div>
                                <span className={MASK}><span data-rise className={`${RISE} ml-[1.6vw] text-[0.85rem]`}>{p.place}</span></span>
                                <h3 aria-label={p.name} className={`${MASK} text-[clamp(2.6rem,7.6vw,9rem)] font-normal uppercase leading-[0.98] [font-family:inherit]`}>{p.name.split(" ").map((word, w) => (
                                    <span key={w} className="mr-[0.25em] inline-block overflow-hidden whitespace-nowrap align-top">
                                        {[...word].map((c, i) => <span key={i} data-rise className="inline-block will-change-transform">{c}</span>)}
                                    </span>
                                ))}</h3>
                            </div>
                            <a className={`${MASK} group/view shrink-0 pb-8 text-[0.9rem] max-md:ml-[1.6vw]`} href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection("#contact"); }}>
                                <span data-rise className={RISE}>View Project<span className="ml-[0.7rem] inline-block [transition:translate_0.4s_var(--ease-soft)] group-hover/view:translate-x-1.5" aria-hidden="true">→</span></span>
                            </a>
                        </div>
                    </article>
                ))}

                <div data-index className="absolute left-0 top-1/2 grid -translate-y-1/2 gap-[0.7rem] text-[0.65rem] max-md:hidden" style={{ opacity: 0 }}>
                    {PROJECTS.map((p, n) => <div key={p.img} data-mark className="group flex items-center gap-[0.6rem] opacity-40 transition-opacity duration-500 data-[on=true]:opacity-100"><i className="h-px w-[1.6rem] bg-current [transition:width_0.5s_var(--ease-soft)] group-data-[on=true]:w-[2.6rem]" />{String(n + 1).padStart(2, "0")}</div>)}
                </div>

                <div data-outro className={`${LAYER} overflow-hidden bg-black text-[#f7f4ee] will-change-transform`} style={{ visibility: "hidden" }}>
                    <Vines />
                    <div className="absolute left-[16%] top-[45%] max-w-[min(52rem,84vw)] max-md:left-[8%]">
                        <h2 className="max-w-none text-[clamp(2rem,4.4vw,5rem)] font-normal uppercase leading-[1.15] [font-family:FashionNorsa,serif]">
                            <span className={MASK}><span data-line className={RISE}>More projects</span></span>
                            <span className={MASK}><span data-line className={RISE}>are in progress.</span></span>
                        </h2>
                        <p className={`${MASK} mt-5 max-w-[32rem] text-[0.85rem] leading-[1.7]`}><span data-line className={RISE}>Our next chapter is already taking shape. We are working on new Dhimahi spaces with the same care for design, detail and everyday living. Talk to our team to hear about upcoming projects, and be among the first to know when they are announced.</span></p>
                    </div>
                </div>
            </div>
        </section>
    );
}