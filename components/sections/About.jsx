"use client";
import { useEffect, useRef } from "react";
import { clamp } from "@/lib/math";

const GOLD = "#f5cb8a", SAGE = "#93bd91";
const span = (p, a, b) => clamp((p - a) / (b - a));
const ease = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

// the villa, in metres; the front faces -z. Layers are listed bottom-up, which is also the paint order
const STONE = [222, 205, 176], TIMBER = [150, 96, 54], SLAB = [238, 232, 218], DECK = [168, 152, 126];
const quad = (side, x1, x2, y1, y2, z1, z2) => ({
    front: [[x1, y1, z1], [x2, y1, z1], [x2, y2, z1], [x1, y2, z1]],
    back: [[x2, y1, z2], [x1, y1, z2], [x1, y2, z2], [x2, y2, z2]],
    left: [[x1, y1, z2], [x1, y1, z1], [x1, y2, z1], [x1, y2, z2]],
    right: [[x2, y1, z1], [x2, y1, z2], [x2, y2, z2], [x2, y2, z1]],
    top: [[x1, y2, z1], [x2, y2, z1], [x2, y2, z2], [x1, y2, z2]],
}[side]);
const NORMALS = { front: [0, 0, -1], back: [0, 0, 1], left: [-1, 0, 0], right: [1, 0, 0], top: [0, 1, 0] };
const FACES = [];
let layer = -1;
const box = (color, x1, x2, y1, y2, z1, z2, decals = {}) => ++layer >= 0 && Object.keys(NORMALS).forEach((side) =>
    FACES.push({ layer, base: y1, color, n: NORMALS[side], pts: quad(side, x1, x2, y1, y2, z1, z2), decals: decals[side] || [] }));

// decals are painted straight after their wall, so they can never sort wrongly
const glass = (side, a, b, y1, y2, at) => {
    const on = (u, v) => (side === "front" || side === "back" ? [u, v, at] : [at, v, u]);
    const rect = (u1, u2) => [on(u1, y1), on(u2, y1), on(u2, y2), on(u1, y2)];
    const count = Math.max(1, Math.round((b - a) / 0.55)), step = (b - a) / count;
    return [{ glow: true, pts: rect(a, b) }, ...Array.from({ length: count + 1 }, (_, i) => ({ fill: "#1b2420", pts: rect(a + i * step - 0.02, a + i * step + 0.02) }))];
};
const slats = (a, b, y1, y2, z) => Array.from({ length: Math.floor((b - a) / 0.16) }, (_, i) => ({ fill: "#4a2c1699", pts: quad("front", a + i * 0.16, a + i * 0.16 + 0.05, y1, y2, z, z) }));

box(DECK, -4.6, 4.6, 0, 0.2, -3.4, 2.7, {
    top: [
        { fill: "#3f8f8a", pts: quad("top", 0.9, 4.2, 0.2, 0.2, -3.1, -2.3) },
        ...[0, 1, 2].map((i) => ({ fill: "#eee8da", pts: quad("top", -0.7, 0.7, 0.2, 0.2, -3.3 + i * 0.35, -3.08 + i * 0.35) })),
    ]
});
box(STONE, -3.5, 2.5, 0.2, 2.1, -2, 2, {
    front: [...glass("front", -3.2, -1.1, 0.35, 1.85, -2), ...glass("front", 0.9, 2.3, 0.35, 1.85, -2), { fill: "#6d4020", pts: quad("front", -0.6, 0.6, 0.2, 1.8, -2, -2) }],
    left: glass("left", -1.5, 1.5, 0.5, 1.8, -3.5),
    right: glass("right", -1.5, 1.5, 0.5, 1.8, 2.5),
    back: glass("back", -2.8, 1.8, 0.6, 1.7, 2),
});
box(SLAB, -4, 2.9, 2.1, 2.3, -2.6, 2.3);
box(TIMBER, -1.5, 3.5, 2.3, 3.9, -1.5, 1.5, {
    front: [...slats(-1.45, -0.2, 2.3, 3.9, -1.5), ...glass("front", -0.1, 3.2, 2.45, 3.7, -1.5)],
    left: glass("left", -1.1, 1.1, 2.5, 3.65, -1.5),
    right: glass("right", -1.1, 1.1, 2.5, 3.65, 3.5),
    back: glass("back", -0.8, 2.8, 2.6, 3.5, 1.5),
});
box(SLAB, -1.9, 3.9, 3.9, 4.1, -2.1, 1.8);

// where the house sits: [progress, x, y, size]; x and y are fractions of the screen
const WIDE = [[0, .5, .57, 1], [.12, .5, .57, 1], [.18, .21, .36, .5], [.29, .21, .36, .5], [.35, .53, .57, 1], [.42, .53, .57, 1], [.48, .79, .36, .5], [.59, .79, .36, .5], [.65, .47, .57, 1.05], [.69, .47, .57, 1.05], [.74, .23, .55, .6], [.85, .23, .55, .6], [.9, .5, .55, 1], [1, .5, .55, 1]];
const NARROW = WIDE.map(([p, , , s]) => [p, .5, s < .9 ? .26 : .5, s < .9 ? s : 1]);
// when each layer is built: deck, ground floor, first slab, upper floor, roof
const BUILD = [[.08, .14], [.17, .29], [.32, .38], [.45, .57], [.62, .69]];
const CAPTIONS = [
    [0, .15, "md:left-[4vw] md:top-[15%]", "We develop residential and commercial spaces. Scroll to watch one take shape."],
    [.33, .45, "md:left-[4vw] md:bottom-[9%]", "A good home begins with a clear plan and a frame that is built properly."],
    [.62, .73, "md:right-[4vw] md:bottom-[9%]", "Roof on, lights on. This is where a building starts to feel like home."],
];
const VALUES = [["Honest materials", "Chosen to age gracefully."], ["Generous light", "Rooms planned around the sun."], ["Everyday living", "Layouts that suit real routines."], ["Lasting value", "Beautiful long after handover."]];

const Line = ({ children, className = "" }) => <span className="block overflow-hidden pb-[0.08em]"><span data-rise className={`block will-change-transform ${className}`}>{children}</span></span>;
const Photo = ({ name, alt, className }) => <div data-img className={`overflow-hidden ${className}`}><img src={`/images/${name}.webp`} alt={alt} className="size-full object-cover will-change-transform" /></div>;
const TITLE = "font-serif text-[clamp(2rem,4.6vw,5rem)] leading-[1.05]";
const BODY = "max-w-[40ch] text-[clamp(0.9rem,1.1vw,1.1rem)] leading-[1.75] opacity-80";

const keyframe = (frames, p) => {
    const i = Math.max(1, frames.findIndex((f) => f[0] >= p));
    const a = frames[i - 1], b = frames[i], t = ease(span(p, a[0], b[0]));
    return [1, 2, 3].map((k) => mix(a[k], b[k], t));
};

export default function About() {
    const root = useRef(null);

    useEffect(() => {
        const el = root.current, view = el.querySelector("canvas"), ctx = view.getContext("2d");
        const photo = el.querySelector("[data-photo]"), copy = el.querySelector("[data-copy]");
        const chapters = [...el.querySelectorAll("[data-from]")];
        let raf, now = null, last = "";

        const draw = () => {
            raf = requestAnimationFrame(draw);
            const r = el.getBoundingClientRect(), h = innerHeight;
            if (r.top > h || r.bottom < 0) return void (now = null);
            const target = clamp((h * 0.5 - r.top) / (r.height - h * 0.5));
            now = now === null || Math.abs(target - now) < 0.0005 ? target : now + (target - now) * 0.08;
            const p = now;

            const w = view.clientWidth, H = view.clientHeight, phone = w < 768;
            const dpr = Math.min(devicePixelRatio, phone ? 1.25 : 2); // fewer pixels to fill on phones
            // nothing moved since the last frame, so there is nothing to redraw
            const key = `${p}|${w}|${H}`;
            if (key === last) return;
            last = key;
            if (view.width !== Math.round(w * dpr) || view.height !== Math.round(H * dpr)) { view.width = w * dpr; view.height = H * dpr; }
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, w, H);

            const fly = ease(span(p, 0.88, 0.93));
            const [px, py, size] = keyframe(w < 768 ? NARROW : WIDE, p);
            const yaw = mix(-0.7, Math.PI * 4, span(p, 0, 0.9));
            const pitch = mix(mix(0.95, 0.38, ease(span(p, 0.06, 0.3))), 0, fly);
            const dist = mix(13, 5, fly), cy = mix(1.5, 1, fly);
            const f = (w < 768 ? w * 1.05 : Math.min(w * 0.72, H * 1.25)) * size;
            const turn = ([x, y, z]) => {
                const x1 = x * Math.cos(yaw) - z * Math.sin(yaw), z1 = x * Math.sin(yaw) + z * Math.cos(yaw);
                return [x1, y * Math.cos(pitch) + z1 * Math.sin(pitch), z1 * Math.cos(pitch) - y * Math.sin(pitch)];
            };
            const project = ([x, y, z]) => {
                const [a, b, c] = turn([x, y - cy, z]), s = f / Math.max(0.5, dist + c);
                return [px * w + a * s, py * H - b * s];
            };
            const trace = (pts) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); };
            const lit = ease(span(p, 0.69, 0.76));

            const [gx, gy] = project([0, 0, 0]);
            const pool = ctx.createRadialGradient(gx, gy, 0, gx, gy, f * 0.6);
            pool.addColorStop(0, `rgba(245,203,138,${0.08 + 0.16 * lit})`);
            pool.addColorStop(1, "rgba(245,203,138,0)");
            ctx.fillStyle = pool;
            ctx.fillRect(0, 0, w, H);
            ctx.lineWidth = 1;
            ctx.strokeStyle = "#557d6440";
            for (let i = -6; i <= 6; i++) [[[i, 0, -6], [i, 0, 6]], [[-6, 0, i], [6, 0, i]]].forEach((l) => { trace(l.map(project)); ctx.stroke(); });

            const drawn = span(p, 0, 0.09);
            FACES.forEach((face) => {
                const solid = ease(span(p, ...BUILD[face.layer]));
                // each finished layer grows up from its own base
                const grow = ([x, y, z]) => project([x, face.base + (y - face.base) * solid, z]);
                const n = turn(face.n), c = turn([face.pts[0][0], face.pts[0][1] - cy, face.pts[0][2]]);
                const facing = n[0] * c[0] + n[1] * c[1] + n[2] * (c[2] + dist) < 0;
                // the full blueprint stays as a faint guide until its layer is built
                if (drawn && solid < 1) {
                    ctx.strokeStyle = `rgba(245,203,138,${0.55 * (1 - solid)})`;
                    ctx.setLineDash(drawn < 1 ? [drawn * f * 0.6, f] : []);
                    const ghost = face.pts.map(project);
                    trace([...ghost, ghost[0]]);
                    ctx.stroke();
                    ctx.setLineDash([]);
                }
                if (!facing || !solid) return;
                const pts = face.pts.map(grow);
                const light = 0.42 + 0.62 * Math.max(0, face.n[0] * -0.4 + face.n[1] * 0.75 + face.n[2] * -0.53);
                const fill = ctx.createLinearGradient(0, Math.min(...pts.map((q) => q[1])), 0, Math.max(...pts.map((q) => q[1])) + 1);
                fill.addColorStop(0, `rgb(${face.color.map((v) => v * light)})`);
                fill.addColorStop(1, `rgb(${face.color.map((v) => v * light * 0.72)})`);
                ctx.globalAlpha = Math.min(1, solid * 2);
                ctx.fillStyle = fill;
                trace(pts);
                ctx.fill();
                face.decals.forEach((d) => {
                    const q = d.pts.map(grow);
                    ctx.fillStyle = d.fill;
                    if (d.glow) {
                        const g = ctx.createLinearGradient(0, q[2][1], 0, q[0][1] + 1);
                        g.addColorStop(0, `rgb(${40 + 215 * lit},${58 + 158 * lit},${62 + 68 * lit})`);
                        g.addColorStop(1, `rgb(${22 + 190 * lit},${36 + 92 * lit},${40 + 10 * lit})`);
                        ctx.fillStyle = g;
                        ctx.shadowColor = `rgba(255,190,100,${0.8 * lit})`;
                        ctx.shadowBlur = phone ? 0 : 28 * lit * size; // blur is very slow on phones
                    }
                    trace(q);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                });
                ctx.strokeStyle = "rgba(245,203,138,0.4)";
                trace([...pts, pts[0]]);
                ctx.stroke();
                ctx.globalAlpha = 1;
            });

            chapters.forEach((ch) => {
                const from = +ch.dataset.from, to = +ch.dataset.to;
                const out = ease(span(p, to - 0.025, to));
                const on = p >= from && p < to;
                ch.style.visibility = on ? "visible" : "hidden";
                if (!on) return;
                ch.style.opacity = 1 - out;
                ch.querySelectorAll("[data-rise]").forEach((node, i) => {
                    const t = from ? ease(span(p, from + 0.012 + i * 0.006, from + 0.045 + i * 0.006)) : 1;
                    node.style.transform = `translateY(${(1 - t) * 115 - out * 115}%)`;
                });
                ch.querySelectorAll("[data-img]").forEach((node, i) => {
                    const t = ease(span(p, from + 0.01 + i * 0.02, from + 0.065 + i * 0.02));
                    const drift = span(p, from, to) - 0.5;
                    node.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
                    node.style.transform = `perspective(900px) translateY(${-drift * (i + 1) * 45}px) rotateY(${(1 - t) * -25}deg)`;
                    node.firstChild.style.transform = `scale(${1.35 - 0.25 * t})`;
                });
            });

            // the doorway grows into the photograph
            const open = ease(span(p, 0.93, 0.975));
            const [x1, y1] = project([-0.6, 1.8, -2]), [x2, y2] = project([0.6, 0.2, -2]);
            photo.style.opacity = span(p, 0.915, 0.935);
            photo.style.clipPath = `inset(${mix(y1, 0, open)}px ${mix(w - x2, 0, open)}px ${mix(H - y2, 0, open)}px ${mix(x1, 0, open)}px)`;
            photo.firstChild.style.transform = `scale(${mix(1.3, 1, span(p, 0.92, 1))})`;
            const end = ease(span(p, 0.96, 0.995));
            copy.style.opacity = end;
            copy.style.transform = `translateY(${(1 - end) * 50}px)`;
        };
        raf = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <section ref={root} id="about" className="relative h-[800vh] bg-green text-cream max-md:h-[600vh]">
            <div className="sticky top-0 h-lvh overflow-hidden">
                <canvas className="absolute inset-0 size-full" aria-hidden="true" />

                <div className="absolute inset-x-0 top-0 h-dvh">
                    {CAPTIONS.map(([from, to, place, text]) => (
                        <div key={text} data-from={from} data-to={to} className={`absolute max-md:inset-x-6 max-md:bottom-[5%] md:w-[min(22rem,26vw)] ${place}`}>
                            <Line className="text-[1rem] leading-[1.7]">{text}</Line>
                        </div>
                    ))}

                    <div data-from=".15" data-to=".32" className="absolute bottom-[6%] left-[44vw] right-[4vw] top-[14%] grid grid-cols-[1.15fr_1fr] items-center gap-[3vw] max-md:left-6 max-md:right-6 max-md:top-[46%] max-md:grid-cols-1">
                        <div>
                            <h2 className={`${TITLE}`}><Line>Every detail</Line><Line>earns its</Line><Line>place.</Line></h2>
                            <Line className={`${BODY} mt-6`}>Dhimahi develops residential and commercial spaces with a simple rule, from the first sketch to the last handle.</Line>
                        </div>
                        <Photo name="courtyard-1" alt="Courtyard entrance with a tall glass door" className="h-full max-h-[70vh] max-md:hidden" />
                    </div>

                    <div data-from=".45" data-to=".62" className="absolute bottom-[6%] left-[4vw] right-[40vw] top-[14%] flex flex-col justify-center gap-8 max-md:left-6 max-md:right-6 max-md:top-[46%]">
                        <div>
                            <h2 className={`${TITLE}`}><Line>Light, stone</Line><Line>and timber.</Line></h2>
                            <Line className={`${BODY} mt-5`}>Warm materials and open courtyards, so that spaces stay calm, bright and comfortable through the day.</Line>
                        </div>
                        <div className="flex h-[36vh] gap-[1.5vw] max-md:h-[18vh]">
                            <Photo name="courtyard-2" alt="Dhimahi courtyard" className="flex-1" />
                            <Photo name="courtyard-3" alt="Dhimahi courtyard detail" className="mt-8 flex-1" />
                        </div>
                    </div>

                    <div data-from=".72" data-to=".89" className="absolute bottom-[6%] left-[46vw] right-[5vw] top-[14%] flex flex-col justify-center max-md:left-6 max-md:right-6 max-md:top-[46%]">
                        <ul>
                            {VALUES.map(([title, text], i) => (
                                <li key={title} className="border-t border-cream/20 py-[2.2vh]">
                                    <Line><span className="mr-5 align-middle text-[0.75rem] text-[#f5cb8a]">0{i + 1}</span><span className="font-serif text-[clamp(1.5rem,3vw,3.2rem)]">{title}</span></Line>
                                    <Line className={`${BODY} md:ml-10`}>{text}</Line>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div data-photo className="absolute inset-0 overflow-hidden opacity-0">
                    <img src="/images/about.webp" alt="Stone and timber entrance detail" className="size-full object-cover" />
                    <div className="absolute inset-0 bg-[image:linear-gradient(to_top,#10261fee,transparent_65%)]" />
                </div>
                <div className="absolute inset-x-0 top-0 h-dvh">
                    <div data-copy className="absolute bottom-[8%] left-[5vw] right-[5vw] opacity-0">
                        <h2>We build places that stay beautiful long after the keys are handed over.</h2>
                        <p className="mt-4 max-w-[46ch]">Dhimahi develops residential and commercial spaces with a simple rule: every detail should earn its place.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
