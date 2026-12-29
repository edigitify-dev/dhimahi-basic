"use client";
import { useEffect, useRef } from "react";

/* art: coordinates are the pixels of the design mockups */
const COLOR = { g: "#f5cb8a", s: "#93bd91", d: "#557d64" };
const g = (...d) => d.map((p) => ["g", p]);
const s = (...d) => d.map((p) => ["s", p]);
const dim = (...d) => d.map((p) => ["d", p]);
// a leaf from stem (a,b) to tip (c,e), w wide
const leaf = (a, b, c, e, w) => {
    const l = Math.hypot(c - a, e - b), x = (-(e - b) / l) * w, y = ((c - a) / l) * w;
    const mx = (a + c) / 2, my = (b + e) / 2;
    return `M${a} ${b}Q${mx + x} ${my + y} ${c} ${e}Q${mx - x} ${my - y} ${a} ${b}L${c} ${e}`;
};
// long tapered blades: base (a,b), bend (c,e), tip (x,y), w wide
const blades = (list) => list.map(([a, b, c, e, x, y, w]) => ["s", `M${a} ${b}Q${c - w} ${e - w} ${x} ${y}Q${c + w} ${e + w} ${a} ${b}`, "leaf"]);
const leaves = (list) => list.map((v) => ["s", leaf(...v), "leaf"]);

const SCENES = [
    // home
    [
        ...g("M1025 669H1594", "M1095 669V647H1462V669", "M1170 625H1431V647",
            "M1136 466V390A179 176 0 0 1 1495 390V669", "M1181 625V410A117 112 0 0 1 1415 410V625", "M1317 300V390",
            "M1284 422C1284 379 1350 379 1350 422Z", "M1275 589C1250 580 1255 545 1290 547L1310 549C1325 535 1325 505 1370 509C1400 510 1398 522 1392 535L1378 582Q1374 590 1365 589H1275V577C1280 562 1330 565 1370 574Q1378 540 1394 525",
            "M1275 589L1263 625", "M1370 589L1382 625", "M1122 590H1164C1172 610 1170 640 1155 647H1130C1115 640 1112 610 1122 590",
            "M1416 244V625", "M1495 345C1560 330 1612 370 1612 415C1612 480 1550 510 1500 525C1440 550 1412 590 1413 625"),
        ...dim("M1429 255V625", "M1442 265V647", "M1455 278V647", "M1468 295V647", "M1481 320V669"),
        ...s("M1178 276C1120 278 1058 312 1058 345C1058 378 1095 384 1126 376", "M1142 590C1142 540 1140 510 1122 480", "M1142 540C1150 505 1158 490 1166 462", "M1144 590C1150 545 1160 525 1180 505", "M1143 590C1150 555 1165 545 1170 542"),
        ...leaves([[1122, 488, 1058, 444, 14], [1122, 528, 1048, 519, 16], [1141, 512, 1166, 461, 11], [1163, 522, 1215, 492, 11], [1166, 545, 1212, 556, 10]]),
    ],
    // residences
    [
        ...g("M945 650H1648", "M1193 373L1385 291L1583 378", "M1193 373V384L1385 307L1596 396", "M1193 384L1282 411", "M1282 383V458", "M1329 367V448", "M1375 350V440", "M1420 335V440", "M1282 383L1420 335",
            "M1115 495L1393 435L1562 488", "M1115 495V517L1393 462L1477 500", "M1115 517L1190 530", "M1115 517V605", "M1264 517V620", "M1308 510V620", "M1366 500V605", "M1410 494V605", "M1470 484V605", "M1562 488V522",
            "M1023 650V607L1064 604L1182 608V620", "M1064 604V650", "M1115 650Q1115 638 1130 638H1265", "M1137 638Q1137 629 1150 629H1320", "M1158 629Q1158 621 1175 621H1320C1340 612 1345 605 1380 605H1470",
            "M1312 640C1335 620 1355 607 1385 606", "M1119 428C1120 320 1205 223 1308 223C1370 223 1425 255 1455 293",
            ...[1206, 1217, 1228, 1239, 1250].map((x) => `M${x} 526V620`), ...[1481, 1495, 1509, 1523, 1537, 1551].map((x, i) => `M${x} ${350 + i * 6}V${466 + i * 4}`)),
        // tall grass rising from behind the planter
        ...blades([[1088, 604, 1085, 480, 1035, 451, 7], [1088, 604, 1055, 500, 990, 521, 7], [1090, 604, 1095, 470, 1060, 411, 7], [1092, 604, 1095, 470, 1155, 428, 7]]),
        // fronds growing from the ground on the right
        ...blades([[1536, 648, 1520, 560, 1472, 551, 8], [1538, 648, 1530, 570, 1553, 519, 8], [1540, 648, 1560, 545, 1613, 573, 8], [1534, 648, 1480, 585, 1392, 636, 8], [1542, 648, 1570, 600, 1606, 643, 6]]),
        // leafy bush filling the planter
        ...s("M1045 604Q1035 580 990 590Q980 610 987 634", "M1055 604Q1050 575 1030 565", "M1068 604Q1080 575 1125 598"),
        ...leaves([[1040, 590, 1010, 572, 8], [1032, 570, 1030, 556, 7], [1022, 588, 992, 578, 8], [1002, 588, 980, 602, 8], [990, 600, 1000, 620, 7], [987, 615, 978, 636, 6], [1052, 588, 1070, 566, 8], [1045, 575, 1048, 558, 7], [1072, 592, 1095, 578, 8], [1090, 590, 1105, 602, 7], [1105, 593, 1128, 602, 6], [1015, 590, 1012, 603, 6]]),
        // vine trailing over the first-floor slab
        ...s("M1250 455Q1200 432 1175 470Q1165 490 1160 500", "M1190 455Q1175 510 1178 570"),
        ...leaves([[1235, 450, 1250, 462, 6], [1225, 447, 1232, 432, 6], [1207, 447, 1212, 464, 6], [1200, 449, 1188, 437, 6], [1186, 458, 1200, 474, 6], [1178, 466, 1156, 464, 7], [1170, 480, 1150, 490, 6], [1184, 485, 1201, 497, 7], [1180, 500, 1164, 515, 7], [1178, 515, 1194, 529, 6], [1176, 530, 1163, 545, 6], [1177, 545, 1189, 556, 5], [1178, 558, 1177, 576, 5]]),
        // small plant on the balcony
        ...blades([[1448, 449, 1440, 405, 1412, 418, 6], [1450, 449, 1440, 400, 1432, 393, 6], [1452, 449, 1455, 410, 1463, 391, 6], [1454, 449, 1462, 415, 1480, 408, 6]]),
    ],
    // studio
    [
        ...g("M975 685H1603", "M1022 556H1499V560H1022Z", "M1086 560L1048 685", "M1098 560L1073 685", "M1116 560L1155 685", "M1462 565L1497 685", "M1079 556Q1080 549 1090 549H1116Q1126 549 1127 556",
            "M1101 549L1074 458L1178 405", "M1178 392L1191 388L1197 408L1184 412Z", "M1184 412C1172 420 1175 435 1176 445L1221 431Q1212 410 1197 408", "M1187 442Q1195 458 1211 437",
            "M1137 529H1161L1158 554H1140Z", "M1143 529L1137 510", "M1150 529V509", "M1154 529L1161 510", "M1063 313H1255", "M1155 312L1167 269H1205L1217 312", "M1175 312V267H1193V312", "M1183 267V312",
            "M1210 259C1245 215 1300 190 1355 190C1460 190 1539 280 1539 375V685", "M1185 539H1374",
            "M1389 558C1365 590 1350 603 1335 603C1300 602 1285 607 1291 618Q1330 628 1385 628C1440 625 1455 570 1470 526Q1470 518 1445 521C1415 525 1400 540 1389 558",
            "M1303 621L1282 709", "M1377 629L1388 712", "M1434 621L1460 709"),
        ...dim("M1453 222V685", "M1470 235V685", "M1482 255V685", "M1494 270V685", "M1507 290V685",
            "M1253 344H1390V439H1253Z", "M1279 344V340H1286V353H1279Z", "M1268 412H1375", "M1282 412V390L1340 396V412", "M1300 390V368L1312 363L1354 381V412", "M1312 363V412", "M1326 370V412",
            "M1369 447H1429V492H1369Z", "M1375 478Q1390 458 1402 470T1425 468", "M1378 485Q1398 472 1422 481"),
        ...g("M1219 538V517H1290V495L1326 480V538", "M1242 517V505L1300 500V538", "M1326 516H1342V538", "M1256 517V538", "M1272 505V538", "M1309 485V538"),
        ...s("M1065 265H1112L1108 300Q1088 318 1069 300Z", "M1085 265C1060 260 1035 265 1022 285", "M1085 270C1040 290 1035 350 1045 390", "M1085 275C1070 300 1085 340 1083 365"),
        ...leaves([[1075, 252, 1036, 245, 14], [1093, 252, 1130, 236, 12], [1112, 258, 1145, 276, 11], [1038, 270, 1003, 292, 13], [1032, 315, 1003, 346, 12], [1042, 292, 1060, 325, 10], [1045, 335, 1062, 368, 10], [1033, 370, 1018, 410, 10], [1047, 388, 1052, 425, 9], [1074, 300, 1090, 345, 10], [1080, 348, 1090, 385, 9], [1070, 262, 1085, 295, 9]]),
    ],
    // about
    [
        ...g("M998 706H1595", "M1097 657V390C1097 278 1190 184 1305 184C1420 184 1514 278 1514 390V706", "M1133 280V657", "M1049 706V665Q1049 657 1057 657H1164Q1173 657 1173 665V706",
            "M1173 680V452Q1175 435 1190 438L1262 470Q1277 478 1277 492V655", "M1188 680V520C1188 475 1262 475 1262 530V655", "M1188 535C1195 495 1253 505 1253 545V655",
            "M1133 407C1180 420 1205 430 1222 445S1250 462 1262 470", "M1188 655H1337", "M1173 681H1337", "M1180 669H1260", "M1175 694H1270", "M1337 706V635Q1337 622 1350 620Q1430 600 1514 591",
            "M1505 338C1450 312 1400 308 1355 320C1300 330 1260 340 1248 350", "M1497 335C1470 320 1430 312 1400 326C1375 340 1365 355 1345 390", "M1355 320L1320 307", "M1467 322L1422 290"),
        ...s("M1277 580C1300 565 1330 575 1370 555C1430 515 1420 450 1512 436", "M1408 545C1440 510 1465 490 1512 481"),
        ...leaves([[1320, 308, 1253, 291, 19], [1262, 341, 1207, 353, 11], [1278, 343, 1246, 372, 10], [1425, 291, 1385, 254, 16], [1450, 307, 1445, 285, 6], [1375, 340, 1328, 356, 10], [1376, 344, 1315, 414, 22], [1396, 329, 1392, 376, 10]]),
    ],
    // contact
    [
        ...g("M980 680H1583", "M1171 680V496", "M1480 496V680", "M1171 496L1225 455", "M1257 425L1323 376L1390 425", "M1440 463L1480 496", "M1224 524V431Q1224 427 1229 427H1434Q1439 427 1439 431V517",
            "M1171 496L1315 570Q1328 560 1341 570L1480 496", "M1171 675L1315 570", "M1341 570L1475 665Q1482 672 1480 680", "M1258 467H1405", "M1258 496H1405",
            "M1092 467C1088 450 1087 430 1089 412C1096 305 1190 216 1295 216C1405 216 1495 305 1495 412Q1495 450 1483 485", "M1500 465C1550 450 1605 465 1605 507C1605 570 1490 600 1403 611", "M1037 680C1055 635 1105 612 1168 618"),
        ...s("M1170 644C1120 590 1085 520 1064 470"),
        ...leaves([[1072, 462, 1025, 386, 22], [1050, 494, 966, 460, 17], [1085, 555, 993, 537, 17], [1107, 527, 1156, 443, 21]]),
    ],
];

// soft shading that fades in once the lines arrive
const SHADE = [
    <ellipse key="0" cx="1317" cy="426" rx="42" ry="16" fill="url(#glow)" />,
    <path key="1" fill="url(#warm)" d="M1193 384L1385 307L1500 355L1282 411ZM1115 517L1393 462L1470 500L1190 530ZM1391 345L1420 335V440L1391 437ZM1428 497L1470 484V605H1428ZM1481 350L1562 378V488L1481 466Z" />,
    <g key="2"><path fill="url(#beam)" d="M1180 444L1218 432L1290 535H1145Z" /><circle cx="1198" cy="440" r="10" fill="#ffe2ad" /></g>,
    <g key="3"><path fill="url(#dots)" d="M1097 390Q1103 320 1133 280V657H1097ZM1337 706V635Q1337 622 1350 620Q1430 600 1514 591V706ZM1173 655V452Q1175 435 1190 438L1262 470Q1277 478 1277 492V655H1262V530C1262 475 1188 475 1188 520V655Z" /></g>,
    null,
];

/* snake engine */
const STEP = 4;
const POOL = Math.max(...SCENES.map((a) => a.length));
const toD = (pts) => (pts.length > 1 ? "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") : "");
const blank = () => Array.from({ length: POOL }, () => ({ track: [], start: 0, head: 0, tail: 0, hv: 0, tv: 0, gap: 0 }));

function sample(d) {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    const len = el.getTotalLength();
    const n = Math.max(1, Math.ceil(len / STEP));
    return Array.from({ length: n + 1 }, (_, i) => {
        const p = el.getPointAtLength((len * i) / n);
        return [p.x, p.y];
    });
}

// point one snake at its new stroke, or retract it if this scene has no use for it
function aim(k, d, instant) {
    const cut = Math.floor(k.tail);
    const kept = k.track.slice(cut, Math.ceil(k.head) + 1);
    k.head = Math.max(0, k.head - cut);
    k.tail -= cut;
    const shape = d ? sample(d) : [];
    let link = [];
    if (kept.length > 1 && d) {
        const a = kept.at(-1), b = shape[0];
        link = sample(`M${a}Q${(a[0] + b[0]) / 2} ${Math.max(a[1], b[1]) + 60} ${b}`);
    }
    const before = d && kept.length < 2 ? [] : kept.concat(link);
    k.track = before.concat(shape);
    k.start = d ? before.length : Math.max(0, k.track.length - 1);
    k.gap = d ? Math.min(40, shape.length - 1) : 0;
    if (instant) {
        k.tail = k.start;
        k.head = Math.max(0, k.track.length - 1);
    }
}

function step(k, dt, now, line) {
    const end = k.track.length - 1;
    if (end < 0) return false;
    k.hv += (7 * (end - k.head) - 5.3 * k.hv) * dt;
    k.tv += (11 * (k.start - k.tail) - 6.6 * k.tv) * dt;
    k.head = Math.min(end, k.head + k.hv * dt);
    k.tail = Math.max(0, Math.min(k.tail + k.tv * dt, k.start, k.head - k.gap));
    const moving = end - k.head > 0.3 || k.start - k.tail > 0.3;
    const wriggle = moving ? Math.min(5, Math.abs(k.hv) / 40) : 0;
    const from = Math.floor(moving ? k.tail : k.start);
    const pts = [];
    for (let i = from; i <= Math.ceil(moving ? k.head - 0.5 : end); i++) {
        const [x, y] = k.track[Math.min(i, end)];
        const [nx, ny] = k.track[Math.min(i + 1, end)];
        const size = Math.hypot(nx - x, ny - y) || 1;
        const w = Math.sin(i * 0.35 - now * 0.012) * wriggle * Math.max(0, 1 - (k.head - i) / 90);
        pts.push([x - ((ny - y) / size) * w, y + ((nx - x) / size) * w]);
    }
    line.setAttribute("d", toD(pts));
    return moving;
}

export default function LineArt({ active, open }) {
    const lines = useRef([]);
    const snakes = useRef(null);
    const index = active % SCENES.length;
    const scene = SCENES[index];

    useEffect(() => {
        if (!open) {
            const id = setTimeout(() => {
                snakes.current = null;
                lines.current.forEach((l) => l.setAttribute("d", ""));
            }, 300);
            return () => clearTimeout(id);
        }
        const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const wait = snakes.current ? 0 : 1000; // first time: let the green panels land
        snakes.current ??= blank();
        snakes.current.forEach((k, i) => aim(k, SCENES[index][i]?.[1], instant));

        let frame, last;
        const tick = (now) => {
            const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
            last = now;
            let moving = false;
            snakes.current.forEach((k, i) => { if (step(k, dt, now, lines.current[i])) moving = true; });
            if (moving) frame = requestAnimationFrame(tick);
        };
        const timer = setTimeout(() => {
            last = performance.now();
            frame = requestAnimationFrame(tick);
        }, wait);
        return () => {
            clearTimeout(timer);
            cancelAnimationFrame(frame);
        };
    }, [index, open]);

    const fade = (on, delay) => ({ opacity: on ? 1 : 0, transition: on ? `opacity 0.8s ${delay}s` : "opacity 0.25s" });

    return (
        <svg viewBox="940 175 720 545" className="size-full overflow-visible" fill="none" aria-hidden="true"
            style={{ opacity: open ? 1 : 0, transition: open ? "none" : "opacity 0.25s" }}>
            <defs>
                <radialGradient id="glow"><stop stopColor="#ffd98f" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd98f" stopOpacity="0" /></radialGradient>
                <linearGradient id="warm" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f5cb8a" stopOpacity="0.04" /><stop offset="1" stopColor="#f5cb8a" stopOpacity="0.4" /></linearGradient>
                <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffd98f" stopOpacity="0.35" /><stop offset="1" stopColor="#ffd98f" stopOpacity="0" /></linearGradient>
                <pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#f5cb8a" opacity="0.5" /><circle cx="4.5" cy="4.5" r="0.8" fill="#93bd91" opacity="0.5" /></pattern>
            </defs>
            {SHADE.map((shade, i) => <g key={i} style={fade(open && i === index, 2.2)}>{shade}</g>)}
            {/* leaf and star fills */}
            {SCENES.map((items, n) => (
                <g key={n} style={fade(open && n === index, 2)}>
                    {items.filter((it) => it[2]).map(([c, d, kind], i) => (
                        <path key={i} d={d} fill={COLOR[c]} fillOpacity={kind === "solid" ? 1 : 0.3} />
                    ))}
                </g>
            ))}
            {Array.from({ length: POOL }, (_, i) => (
                <path key={i} ref={(el) => { lines.current[i] = el; }} stroke={COLOR[scene[i]?.[0] ?? "g"]}
                    strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" style={{ transition: "stroke 0.8s" }} />
            ))}
        </svg>
    );
}
