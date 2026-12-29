"use client";
import { useEffect, useRef } from "react";

// Image that wipes into view the first time it is scrolled to
export default function RevealImage({ src, alt, className = "" }) {
    const ref = useRef(null);

    useEffect(() => {
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) { entry.target.classList.add("in"); io.disconnect(); }
        }, { threshold: 0.2 });
        io.observe(ref.current);
        return () => io.disconnect();
    }, []);

    return <img ref={ref} className={`w-full bg-sand object-cover [clip-path:inset(75%_0_0_0)] [transition:clip-path_1.3s_var(--ease-soft)] [&.in]:[clip-path:inset(0)] motion-reduce:[clip-path:none] ${className}`} src={src} alt={alt} />;
}
