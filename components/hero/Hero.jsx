"use client";
import { useEffect, useState } from "react";
import HeroScrub from "./HeroScrub";
import HeroMobile from "./HeroMobile";

// Phones get a still image, so the scroll video and loader are never downloaded there
export default function Hero() {
    const [wide, setWide] = useState(null); // unknown until the browser has loaded

    useEffect(() => {
        const query = matchMedia("(min-width: 768px)");
        const update = () => setWide(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);

    if (wide) return <HeroScrub />;
    return (
        <>
            <HeroMobile active={wide === false} />
            {wide === null && <div className="h-svh bg-white max-md:hidden" />}
        </>
    );
}
