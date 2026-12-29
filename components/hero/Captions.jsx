import { script } from "@/lib/fonts";
import SplitLetters from "@/components/ui/SplitLetters";

// Every caption is driven by --p (0 to 1), which the scroll hook sets.
// h-cue is the hook's selector, not a style.
const CUE = "h-cue pointer-events-none invisible absolute z-[1] whitespace-nowrap leading-none [--p:0] [--write:clamp(0,(var(--p)_-_0.1)*4,1)]";
const FADES = "[--out:clamp(0,(var(--p)_-_0.8)*5,1)]";

// script words are written left to right, with a slow glint of warm light
const Script = ({ className, children }) => (
    <span aria-hidden="true" className={`${script.className} block animate-glint bg-[linear-gradient(100deg,#ffd9a0_35%,#fffaf0_50%,#ffd9a0_65%)] bg-[length:250%_100%] bg-clip-text pt-[0.12em] pr-[0.25em] pb-[0.2em] text-transparent opacity-[calc(1_-_var(--out))] [clip-path:inset(0_calc((1_-_var(--write))*100%)_0_0)] ${className}`}>
        {children}
    </span>
);

// Sits inside the sky layer, so the roof passes in front of it
export function SkyCaption() {
    return (
        <p data-cue="sky" aria-label="Come home"
            className={`${CUE} ${FADES} left-1/2 top-[calc(21%_-_var(--p)*5%)] flex -translate-x-1/2 -translate-y-1/2 items-center text-[length:var(--size)] [--size:min(10vw,16svh)] max-md:[--size:13vw]`}>
            <Script className="mr-[-0.1em] pl-[0.25em] text-[1.15em] drop-shadow-[0_2px_14px_#0d2a5288]">Come</Script>
            <SplitLetters text="HOME"
                className="justify-center tracking-[calc(0.03em_+_var(--p)*0.08em)] text-[#fffaf0] [text-shadow:0_4px_30px_#0d2a5266]"
                letterClassName="[transform:translateY(calc((1_-_var(--e))*0.9em))]" />
        </p>
    );
}

export function GroundCaptions() {
    return (
        <>
            <p data-cue="steps" aria-label="Step into the light"
                className={`${CUE} ${FADES} bottom-[9svh] left-[5vw] pl-[1.8vw] [text-shadow:0_2px_18px_#000c] before:absolute before:top-0 before:bottom-[12%] before:left-0 before:w-[3px] before:bg-[#fff3da] before:opacity-[calc(1_-_var(--out))] before:shadow-[0_0_18px_4px_#ffbe6699] before:content-[''] before:[scale:1_clamp(0,var(--p)*5,1)] after:absolute after:-z-[1] after:[inset:-40%_-30%_-40%_-20%] after:bg-[radial-gradient(closest-side,#0b0806a6,#0b080600)] after:opacity-[calc(var(--p)*5_-_var(--out)*5)] after:content-['']`}>
                <SplitLetters text="STEP INTO"
                    className="justify-start font-sans text-[length:min(3.4vw,6svh)] tracking-[0.32em] max-md:text-[5.5vw]"
                    letterClassName="[transform:translateX(calc((1_-_var(--e))*-1.6em))] [filter:blur(calc((1_-_var(--k)_+_var(--out))*10px))]" />
                <Script className="pr-[0.25em] text-[length:min(10vw,19svh)] drop-shadow-[0_3px_12px_#000b] [text-shadow:none] max-md:text-[21vw]">the light</Script>
            </p>
            <p data-cue="room" aria-label="Room to breathe"
                className={`${CUE} inset-x-0 bottom-0 bg-[linear-gradient(#0000,#140d08b3_55%,#140d08e6)] pt-[16svh] pb-[4svh] text-center opacity-[clamp(0,var(--p)*4,1)] [--out:0]`}>
                <SplitLetters text="ROOM TO"
                    className="justify-center pl-[calc(0.15em_+_var(--p)*0.45em)] font-sans text-[length:min(2.8vw,4.5svh)] tracking-[calc(0.15em_+_var(--p)*0.45em)] text-[#fffaf0] max-md:text-[4.5vw]"
                    letterClassName="[transform:translateY(calc((1_-_var(--e))*1.2em))]" />
                <Script className="!inline-block px-[0.25em] text-[length:min(11vw,18svh)] [scale:calc(0.92_+_var(--p)*0.08)] max-md:text-[24vw]">breathe</Script>
            </p>
        </>
    );
}
