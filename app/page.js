import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Contact from "@/components/sections/Contact";
import AboutDetails from "@/components/sections/AboutDetails";

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <About />
                <AboutDetails />
                <Projects />
                <Process />
                <Contact />
            </main>
            <Footer />
        </>
    );
}
