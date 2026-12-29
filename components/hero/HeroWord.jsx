"use client";
import { useEffect } from "react";
import { brand } from "@/lib/fonts";

export default function HeroWord({ ref }) {
    // every font has its own width, so size the big word to the screen
    useEffect(() => {
        const fit = () => {
            const el = ref.current.firstElementChild;
            el.style.fontSize = "";
            const size = parseFloat(getComputedStyle(el).fontSize);
            const share = innerWidth < 768 ? 0.9 : 0.78;
            el.style.fontSize = `${(size * innerWidth * share) / el.offsetWidth}px`;
        };
        document.fonts.ready.then(fit);
        addEventListener("resize", fit);
        return () => removeEventListener("resize", fit);
    }, [ref]);

    return (
        <div ref={ref} className="absolute inset-x-0 top-[31%] flex justify-center [transform:translateY(-50%)]">
            <span className={`${brand.className} whitespace-nowrap text-[17.5vw] leading-none opacity-0 [transform:translateY(-80svh)] [transition:transform_1.4s_var(--ease-soft),opacity_0.3s] max-md:text-[19vw] group-data-[phase=word]/hero:opacity-100 group-data-[phase=word]/hero:[transform:none] group-data-[phase=ready]/hero:opacity-100 group-data-[phase=ready]/hero:[transform:none]`}>DHIMAHI</span>
        </div>
    );
}
