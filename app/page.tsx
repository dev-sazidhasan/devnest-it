import Navbar from "./components/Navbar";
import CursorGlow from "./components/CursorGlow";
import MotionPreferences from "./components/MotionPreferences";
import Hero from "./home/Hero";
import About from "./home/About";
import Services from "./home/Services";
import Portfolio from "./home/Portfolio";
import Contact from "./home/Contact";
import Footer from "./home/Footer";
import Developer from "./home/Developer";

export default function HomePage() {
    return (
        <MotionPreferences>
            <main className="site-main">
                <Navbar />
                <CursorGlow />
                <Hero />
                <About />
                <Services />
                <Portfolio />
                <Developer />
                <Contact />
                <Footer />
            </main>
        </MotionPreferences>
    );
}
