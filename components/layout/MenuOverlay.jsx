"use client";
import { useState } from "react";
import { EMAIL, NAV_LINKS } from "@/data/navigation";
import { brand } from "@/lib/fonts";
import LineArt from "./LineArt";

const PANEL = "-mr-px flex-1 origin-bottom bg-green [transform:scaleY(0)] [transition:transform_0.7s_cubic-bezier(0.76,0,0.24,1)_calc(0.3s_+_var(--n)*0.05s)] group-data-[open=true]/menu:origin-top group-data-[open=true]/menu:[transform:scaleY(1)] group-data-[open=true]/menu:[transition:transform_0.7s_cubic-bezier(0.76,0,0.24,1)_calc(var(--n)*0.07s)]";
const LINK = "group/link flex items-baseline gap-6 text-[length:min(6.5vw,11svh)] leading-[1.15] [transition:opacity_0.3s,translate_0.5s_var(--ease-soft)] group-hover/nav:opacity-30 hover:translate-x-6 hover:!opacity-100 focus-visible:translate-x-6 focus-visible:!opacity-100 max-md:text-[length:min(11vw,9svh)] max-md:leading-[1.4]";
// each letter flips up from below
const LETTER = "inline-block origin-bottom [transform:translateY(110%)_rotateX(-80deg)] [transition:transform_0.4s_ease-in,color_0.3s] group-hover/link:text-[#ffd9a0] group-data-[open=true]/menu:[transform:none] group-data-[open=true]/menu:[transition:transform_0.9s_var(--ease-soft)_calc(0.45s_+_var(--n)*0.08s_+_var(--i)*0.025s),color_0.3s_calc(var(--i)*0.025s)]";

export default function MenuOverlay({ open, onNavigate }) {
    const [active, setActive] = useState(0);

    return (
        <div id="site-menu" data-open={open} inert={!open}
            className="group/menu invisible fixed inset-0 z-[25] grid grid-cols-[1.3fr_1fr] grid-rows-[1fr_auto] gap-x-[4vw] gap-y-6 px-[4vw] pt-28 pb-8 text-cream [transition:visibility_0s_1.1s] data-[open=true]:visible data-[open=true]:[transition:none] max-md:grid-cols-1">
            {/* five panels drop in one after another */}
            <div className="absolute inset-0 -z-[1] flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((n) => <i key={n} style={{ "--n": n }} className={PANEL} />)}
            </div>

            <nav className="group/nav flex flex-col items-start justify-center" aria-label="Main">
                {NAV_LINKS.map(({ label, href }, n) => (
                    <a key={label} href={href} style={{ "--n": n }} aria-label={label} className={`${brand.className} ${LINK}`}
                        onClick={(e) => onNavigate(e, href)} onPointerEnter={() => setActive(n)} onFocus={() => setActive(n)}>
                        <small className="font-sans text-[0.75rem] text-brass opacity-0 transition-opacity group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:delay-700" aria-hidden="true">0{n + 1}</small>
                        <span className="flex overflow-hidden [perspective:600px]" aria-hidden="true">
                            {[...label.toUpperCase()].map((c, i) => <span key={i} style={{ "--i": i }} className={LETTER}>{c}</span>)}
                        </span>
                    </a>
                ))}
            </nav>

            {/* one line that redraws itself for the hovered link */}
            <div className="relative h-[min(62svh,100%)] self-center text-[#ffd9a0] max-md:hidden" aria-hidden="true">
                <LineArt active={active} open={open} />
            </div>

            <div className="col-span-full flex flex-wrap justify-between gap-3 border-t border-cream/20 pt-5 text-[0.72rem] tracking-[0.3em] opacity-0 transition-opacity duration-300 group-data-[open=true]/menu:opacity-100 group-data-[open=true]/menu:delay-900 group-data-[open=true]/menu:duration-700">
                <span>ARCHITECTURE / LANDSCAPE / LIVING</span>
                <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </div>
        </div>
    );
}
