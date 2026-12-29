"use client";
import { useHeroSequence } from "@/hooks/useHeroSequence";
import { skyClip } from "@/lib/skyClip";
import HeroWord from "./HeroWord";
import HeroIntro from "./HeroIntro";
import Loader from "./Loader";
import { SkyCaption, GroundCaptions } from "./Captions";

export default function HeroScrub() {
    const { root, video, sky, word, count, phase } = useHeroSequence();

    return (
        // "hero" and "h-root" are used by the header and the scroll hook
        <section ref={root} data-phase={phase} className="hero h-root group/hero h-[700vh] bg-white font-display">
            <div className="sticky top-0 h-lvh overflow-hidden text-cream">
                <div className="absolute top-1/2 left-1/2 h-[max(100lvh,56.25vw)] w-[max(100vw,177.78lvh)] -translate-x-1/2 -translate-y-1/2">
                    <video ref={video} muted playsInline preload="auto"
                        className="absolute inset-0 size-full opacity-0 [filter:blur(30px)] [scale:1.06] [transition:opacity_1.3s,filter_1.3s,scale_1.3s] group-[:not([data-phase=load])]/hero:opacity-100 group-[:not([data-phase=load])]/hero:[filter:none] group-[:not([data-phase=load])]/hero:[scale:1]" />
                    <div ref={sky} className="pointer-events-none absolute inset-0" style={{ clipPath: skyClip(60) }}>
                        <HeroWord ref={word} />
                        <SkyCaption />
                    </div>
                </div>
                {/* the visible screen: keeps text clear of the mobile URL bar */}
                <div className="absolute inset-x-0 top-0 h-dvh">
                    <GroundCaptions />
                    <Loader count={count} />
                    <HeroIntro />
                </div>
            </div>
        </section>
    );
}
