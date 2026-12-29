"use client";
import { useEffect, useRef } from "react";

const VERTEX = `attribute vec2 p; varying vec2 uv;
void main() { uv = vec2(p.x + 1.0, 1.0 - p.y) * 0.5; gl_Position = vec4(p, 0.0, 1.0); }`;

// black pixels become transparent
const FRAGMENT = `precision mediump float; uniform sampler2D video; varying vec2 uv;
void main() {
    vec4 c = texture2D(video, uv);
    float a = c.a * smoothstep(0.03, 0.14, max(c.r, max(c.g, c.b)));
    gl_FragColor = vec4(c.rgb * a, a);
}`;

export default function Vines() {
    const canvas = useRef(null);
    const video = useRef(null);

    useEffect(() => {
        const view = canvas.current, clip = video.current;
        const gl = view.getContext("webgl");
        if (!gl) return;

        const program = gl.createProgram();
        [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, code]) => {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, code);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        });
        gl.linkProgram(program);
        gl.useProgram(program);

        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const p = gl.getAttribLocation(program, "p");
        gl.enableVertexAttribArray(p);
        gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

        let raf;
        const draw = () => {
            raf = requestAnimationFrame(draw);
            // only play while the panel is on screen
            const box = view.parentElement.getBoundingClientRect();
            const seen = view.parentElement.style.visibility !== "hidden" && box.bottom > 0 && box.top < innerHeight;
            if (!seen) return clip.pause();
            if (clip.paused) clip.play().catch(() => { });
            if (clip.readyState < 2) return;

            if (view.width !== clip.videoWidth) {
                view.width = clip.videoWidth;
                view.height = clip.videoHeight;
                gl.viewport(0, 0, view.width, view.height);
            }
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, clip);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        draw();
        return () => cancelAnimationFrame(raf);
    }, []);

    return (
        <>
            <video ref={video} src="/videos/vine.webm" muted loop playsInline preload="auto" className="pointer-events-none absolute size-px opacity-0" />
            <canvas ref={canvas} width="0" height="0" aria-hidden="true" className="pointer-events-none absolute -top-[3vw] left-0 h-auto w-full max-md:-left-[60%] max-md:w-[220%] max-md:max-w-none" />
        </>
    );
}
