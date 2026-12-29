"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { scroller, scrollToSection } from "@/lib/scroll";
import Loader from "./Loader";

export default function HeroMobile({ active }) {
    const [count, setCount] = useState(0);
    const phase = count < 100 ? "load" : "ready";

    useEffect(() => {
        if (!active) return;
        history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
        document.documentElement.dataset.phase = "load"; // hides the header
        const lenis = new Lenis({ autoRaf: true }); // the menu scrolls through this
        lenis.stop();
        scroller.current = lenis;

        const photo = new Image();
        photo.src = "/images/hero-mobile.webp";
        const start = performance.now();
        let raf;
        // counts for 4s while the sketch draws, and waits for the photo
        const tick = (time) => {
            const n = Math.floor(Math.min((time - start) / 4000, photo.complete ? 1 : 0.99) * 100);
            setCount(Math.max(0, n));
            if (n < 100) return void (raf = requestAnimationFrame(tick));
            document.documentElement.dataset.phase = "ready";
            lenis.start();
        };
        raf = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(raf);
            lenis.destroy();
            scroller.current = null;
        };
    }, [active]);

    return (
        <section data-phase={phase} className="hero group/hero relative h-dvh min-h-[36rem] overflow-hidden bg-green text-cream md:hidden">
            <img src="/images/hero-mobile.webp" alt="Modern house entrance lit at twilight" fetchPriority="high"
                className="absolute inset-0 size-full object-cover object-bottom" />

            <svg viewBox="0 0 326 600" fill="none" aria-hidden="true" className="absolute top-[18.5%] right-[4vw] w-[38vw]">
                <defs>
                    <linearGradient id="arch" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="90" y2="20">
                        <stop stopColor="#e8c39e" stopOpacity="0" />
                        <stop offset="1" stopColor="#e8c39e" />
                    </linearGradient>
                </defs>
                <path d="M2 115C25 47 90 2 162 2C251 2 324 72 324 162V600" stroke="url(#arch)" strokeWidth="2" />
            </svg>

            <div className="absolute top-[17.5%] left-[10.5vw]">
                <p className="border-l border-cream/70 py-1 pl-[7vw] text-[2.5vw] uppercase leading-[1.9] tracking-[0.3em]">
                    Architecture /<br />Landscape /<br />Living
                </p>
                <h1 className="mt-[5vw] font-display text-[15.5vw] leading-none">DHIMAHI</h1>
                <p className="mt-[2vw] ml-[1.5vw] font-display text-[5.8vw] italic leading-[1.2]">A quieter kind<br />of presence.</p>
                <i className="mt-[5vw] ml-[1.5vw] block h-0.5 w-[11vw] bg-[#e8c39e]" />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex h-[max(6.5rem,27vw)] items-center rounded-tl-[16vw] bg-[#f5e8d9] pr-[9vw] pb-[2vw] pl-[9.5vw] text-green">
                {/* the curve that rises into the photo on the right */}
                <i className="absolute right-0 bottom-full size-[11vw] bg-[radial-gradient(circle_at_0_0,#0000_calc(11vw_-_0.5px),#f5e8d9_11vw)]" />
                {/* <span className="font-display text-[4.2vw]">01</span> */}
                <i className="mx-[4vw] h-px w-[10.5vw] bg-current opacity-60" />
                <p className="text-[2.7vw] uppercase leading-[1.7] tracking-[0.25em]">Spaces that<br />feel considered</p>
                <a href="#about" aria-label="Explore Dhimahi" onClick={(e) => { e.preventDefault(); scrollToSection("#about"); }}
                    className="ml-auto grid size-[max(2.75rem,10vw)] shrink-0 place-items-center rounded-full border border-current text-[5vw]">→</a>
            </div>

            {active && (
                <>
                    <div className="absolute inset-0 bg-white [transition:opacity_0.8s,visibility_0.8s] group-[:not([data-phase=load])]/hero:invisible group-[:not([data-phase=load])]/hero:opacity-0" />
                    <Loader count={count} />
                </>
            )}
        </section>
    );
}
