import { STEPS } from "@/data/process";

export default function Process() {
    return (
        <section id="process" className="bg-green text-sand px-[clamp(1.25rem,5vw,5rem)] py-[clamp(5rem,11vw,11rem)]">
            <h2>From land to handover</h2>
            <ol className="mt-16">
                {STEPS.map(({ title, text }) => <li key={title} className="grid grid-cols-[1fr_1.4fr] gap-8 border-t border-sand/25 py-10 max-md:grid-cols-1 max-md:gap-6"><h3>{title}</h3><p>{text}</p></li>)}
            </ol>
        </section>
    );
}
