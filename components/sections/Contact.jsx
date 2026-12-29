import { EMAIL } from "@/data/navigation";

export default function Contact() {
    return (
        <section id="contact" className="relative grid min-h-[90svh] place-items-center bg-green text-center text-white">
            <img src="/images/contact.webp" alt="" className="absolute inset-0 size-full object-cover brightness-50" />
            <div className="relative grid justify-items-center gap-10 p-[clamp(1.25rem,5vw,5rem)]">
                <h2>Come and see it in person.</h2>
                <a className="rounded-full bg-sand px-10 py-4 text-green transition-colors hover:bg-white" href={`mailto:${EMAIL}`}>Book a site visit</a>
            </div>
        </section>
    );
}
