import './App.css'
import {Route, Routes} from "react-router-dom"
import {Homepage} from "./components/homepage.tsx";
import {PsychometricTest} from "./components/psychometricTest.tsx";
import {ResultWindow} from "./components/ResultWindow.tsx";
import {CareerResources} from "./components/careerResources.tsx";
import {ResourceCard} from "./components/ResourceCard.tsx";
import {ResumeGenerator} from "./components/ResumeGenerator.tsx";
import HeroSection from "./components/Landingpage/HeroSection.tsx";
import StatsSection from "./components/Landingpage/StatsSection.tsx";
import FeaturesSection from "./components/Landingpage/FeaturesSection.tsx";
import FutureSection from "./components/Landingpage/FutureSection.tsx";
import CTASection from "./components/Landingpage/CTASection.tsx";
import Footer from "./components/Landingpage/Footer.tsx";
import Navigation from "./components/Landingpage/Navigation.tsx";

function App() {

  return (
    <div>

        <Routes>
            <Route path="/" element={
                <div className="App">
                    <Navigation />
                    <HeroSection />
                    <StatsSection />
                    <FeaturesSection />
                    <FutureSection />
                    <CTASection />
                    <Footer />
                </div>
            }/>
            <Route path="/home" element={<Homepage/>} />
            <Route path="/test" element={<PsychometricTest/>} />
            <Route path="/result" element={<ResultWindow/>} />
            <Route path="/resources" element={<CareerResources/>} />
            <Route path="/resourceCard" element={<ResourceCard/>} />
            <Route path="/resume_gen" element={<ResumeGenerator/>} />
        </Routes>
    </div>
  )
}

export default App
