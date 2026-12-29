"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { CAPTIONS } from "@/data/captions";
import { clamp } from "@/lib/math";
import { scroller } from "@/lib/scroll";
import { skyClip } from "@/lib/skyClip";

const HOLD = 2.01; // the intro stops on this second of the video

// Runs the intro (load, play, title drop) and then ties the video to scroll
export function useHeroSequence() {
    const root = useRef(null);
    const video = useRef(null);
    const sky = useRef(null);
    const word = useRef(null);
    const [count, setCount] = useState(0);
    const [phase, setPhase] = useState("load");

    useEffect(() => {
        const v = video.current;
        const abort = new AbortController();
        let raf, url, loaded = 0, failed = false, state = "load", cur = HOLD, since = 0, shown = -1, lift = 0;
        const go = (s) => {
            state = s;
            since = performance.now();
            setPhase(s);
            document.documentElement.dataset.phase = s; // the header reads this
        };
        const unlock = () => { go("ready"); lenis.start(); };

        history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
        document.documentElement.dataset.phase = "load";
        const lenis = new Lenis({ lerp: 0.08 });
        lenis.stop();
        scroller.current = lenis;

        (async () => {
            try {
                const res = await fetch("/videos/hero.mp4", { signal: abort.signal });
                if (!res.ok) throw new Error("video missing");
                const total = Number(res.headers.get("content-length")) || 9e6;
                const reader = res.body.getReader();
                const chunks = [];
                let got = 0;
                for (; ;) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    chunks.push(value);
                    got += value.length;
                    loaded = Math.min(0.99, got / total);
                }
                url = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
                v.src = url;
                v.onloadeddata = () => { loaded = 1; };
                v.load();
            } catch (e) {
                if (e.name !== "AbortError") { failed = true; loaded = 1; }
            }
        })();

        const scrub = () => {
            const r = root.current.getBoundingClientRect();
            const y = -r.top;
            lift += (clamp(y / (innerHeight * 0.6)) - lift) * 0.12; // title leaves quickly, eased
            if (lift > 0.999) lift = 1;
            const target = HOLD + clamp(y / (r.height - innerHeight)) * (v.duration - 0.05 - HOLD);
            cur += (target - cur) * 0.25;
            if (Math.abs(target - cur) < 0.01) cur = target;
            if (!v.seeking && Math.abs(v.currentTime - cur) > 1 / 60) v.currentTime = cur;

            const w = word.current;
            w.style.transform = `translateY(calc(-50% - ${lift * (w.offsetTop + w.offsetHeight)}px))`;
            w.style.visibility = lift < 1 ? "visible" : "hidden";

            // follow the roofline of the frame on screen
            const frame = Math.floor(v.currentTime * 30 + 0.01);
            if (!v.seeking && frame !== shown) {
                shown = frame;
                sky.current.style.clipPath = skyClip(frame);
            }
            root.current.classList.toggle("moved", y > 20);
            root.current.querySelectorAll(".h-cue").forEach((el) => {
                const { from, to, stays } = CAPTIONS[el.dataset.cue];
                const q = (cur - from) / (to - from);
                const on = lift === 1 && q > 0 && (q < 1 || stays);
                el.style.visibility = on ? "visible" : "hidden";
                if (on) el.style.setProperty("--p", clamp(q).toFixed(4));
            });
        };

        const start = performance.now();
        const tick = (time) => {
            lenis.raf(time);
            const waited = performance.now() - since;
            if (state === "load") {
                const n = Math.floor(Math.min(loaded, clamp((time - start) / 4000)) * 100);
                setCount(n);
                if (n >= 100) {
                    if (failed) unlock();
                    else {
                        // start playing at once, while the loader fades out over it
                        go("play");
                        v.play().catch(() => { v.currentTime = HOLD; go("hold"); });
                    }
                }
            } else if (state === "play" && v.currentTime >= 2) {
                v.pause();
                v.currentTime = HOLD;
                go("hold");
            } else if (state === "hold" && !v.seeking) {
                go("word");
            } else if (state === "word" && waited > 1500) {
                unlock();
            } else if (state === "ready" && v.duration) {
                scrub();
            }
            raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);

        return () => {
            abort.abort();
            cancelAnimationFrame(raf);
            lenis.destroy();
            scroller.current = null;
            if (url) URL.revokeObjectURL(url);
        };
    }, []);

    return { root, video, sky, word, count, phase };
}
