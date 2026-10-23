import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Actions from "./components/Action/Actions";
import Gallery from "./components/Gallery/Gallery";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
    return (
        <>
            <Header />

            <main>

                <Hero />

                <About />

                <Actions />

                <Gallery />

                <Contact />
                <Footer/>

            </main>
        </>
    );
}

export default App;
