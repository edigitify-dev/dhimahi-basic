"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { scroller, scrollToSection } from "@/lib/scroll";
import MenuOverlay from "./MenuOverlay";

const PILL = "flex h-[3.2rem] items-center rounded-full border text-[0.72rem] tracking-[0.3em]";
const WORD = "font-normal [transition:translate_0.6s_var(--ease-soft)] group-data-[open=true]/header:-translate-y-full";
const LINE = "absolute left-0 h-[1.5px] bg-current [transition:top_0.4s_var(--ease-soft),rotate_0.5s_var(--ease-soft),width_0.3s] group-data-[open=true]/header:top-[5px]";

export default function Header() {
    const [open, setOpen] = useState(false);
    const [solid, setSolid] = useState(false);
    const button = useRef(null);

    // solid bar once the video section has scrolled away
    useEffect(() => {
        const onScroll = () => {
            const hero = document.querySelector(".hero");
            const projects = document.querySelector("#projects")?.dataset;
            setSolid(projects?.dark !== "true" && (hero ? hero.getBoundingClientRect().bottom < 90 : true));
        };
        addEventListener("scroll", onScroll, { passive: true });
        return () => removeEventListener("scroll", onScroll);
    }, []);

    const close = useCallback(() => {
        setOpen(false);
        scroller.current?.start();
        button.current.focus();
    }, []);

    useEffect(() => {
        if (!open) return;
        scroller.current?.stop();
        const onKey = (e) => e.key === "Escape" && close();
        addEventListener("keydown", onKey);
        return () => removeEventListener("keydown", onKey);
    }, [open, close]);

    const navigate = (e, href) => {
        e.preventDefault();
        close();
        scrollToSection(href);
    };

    return (
        <>
            <header data-solid={solid && !open} data-open={open}
                className="group/header invisible fixed inset-x-0 top-0 z-30 flex items-center justify-between px-[4vw] py-6 font-sans text-cream opacity-0 [transition:opacity_0.6s,visibility_0.6s,padding_0.4s,background-color_0.4s,color_0.4s] data-[solid=true]:bg-paper data-[solid=true]:py-3 data-[solid=true]:text-green data-[solid=true]:shadow-[0_1px_0_#10261f1a] [html[data-phase]:not([data-phase=load])_&]:visible [html[data-phase]:not([data-phase=load])_&]:opacity-100">
                <a href="#" className="text-2xl tracking-[0.35em] max-md:text-[1.15rem]" onClick={(e) => navigate(e, "#")}>DHIMAHI</a>
                <div className="flex items-center gap-4">
                    <a href="#contact" className={`${PILL} px-6 max-md:hidden`} onClick={(e) => navigate(e, "#contact")}>ENQUIRE</a>
                    <button ref={button} className={`${PILL} group/burger gap-4 px-5 max-md:w-[3.2rem] max-md:justify-center max-md:px-0`} onClick={() => (open ? close() : setOpen(true))}
                        aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"}>
                        <span className="grid h-[1.2em] overflow-hidden text-left leading-[1.2em] max-md:hidden" aria-hidden="true">
                            <b className={WORD}>MENU</b><b className={WORD}>CLOSE</b>
                        </span>
                        <span className="relative h-3 w-[26px]" aria-hidden="true">
                            <i className={`${LINE} top-px w-full group-data-[open=true]/header:rotate-45`} />
                            <i className={`${LINE} top-[10px] w-[60%] max-md:w-full group-hover/burger:w-full group-data-[open=true]/header:w-full group-data-[open=true]/header:-rotate-45`} />
                        </span>
                    </button>
                </div>
            </header>
            <MenuOverlay open={open} onNavigate={navigate} />
        </>
    );
}
