// visible once the intro is done, hidden again after the first bit of scroll ("moved")
const FADE = "absolute bottom-12 font-sans text-[0.75rem] tracking-[0.3em] opacity-0 transition-opacity duration-700 group-data-[phase=ready]/hero:opacity-100 group-[.moved]/hero:!opacity-0";

export default function HeroIntro() {
    return (
        <>
            <div className={`${FADE} left-[4vw] max-md:text-[0.6rem]`}>
                <p>ARCHITECTURE / LANDSCAPE / LIVING</p>
                <em className="mt-3 block text-base tracking-[0.08em]">A quieter kind of presence.</em>
            </div>
            <div className={`${FADE} right-[4vw] border-l py-4 pl-5 max-md:hidden`}>SCROLL TO EXPLORE</div>
        </>
    );
}
