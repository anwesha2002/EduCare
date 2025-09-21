import './App.css'
import {Route, Routes} from "react-router-dom"
import {Homepage} from "./components/homepage.tsx";
import {PsychometricTest} from "./components/psychometricTest.tsx";
import {ResultWindow} from "./components/ResultWindow.tsx";
import {CareerResources} from "./components/careerResources.tsx";
import {ResourceCard} from "./components/ResourceCard.tsx";
import {ResumeGenerator} from "./components/ResumeGenerator.tsx";

function App() {

  return (
    <>
        <Routes>
            <Route path="/" element={<Homepage/>} />
            <Route path="/test" element={<PsychometricTest/>} />
            <Route path="/result" element={<ResultWindow/>} />
            <Route path="/resources" element={<CareerResources/>} />
            <Route path="/resourceCard" element={<ResourceCard/>} />
            <Route path="/resume_gen" element={<ResumeGenerator/>} />
        </Routes>
    </>
  )
}

export default App
