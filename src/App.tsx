import BackgroundAnimations from './components/BackgroundAnimations';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Approach from './components/Approach';
import Schedule from './components/Schedule';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="min-h-screen overflow-x-hidden">
            <BackgroundAnimations />
            <Header />
            <main>
                <Hero />
                <Services />
                <About />
                <Approach />
                <Schedule />
                <Testimonials />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}

export default App;