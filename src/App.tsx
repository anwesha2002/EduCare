import './App.css'
import {Route, Routes} from "react-router-dom"
import {Homepage} from "./components/homepage.tsx";
import {PsychometricTest} from "./components/psychometricTest.tsx";

function App() {

  return (
    <>
        <Routes>
            <Route path="/" element={<Homepage/>} />
            <Route path="/test" element={<PsychometricTest/>} />
        </Routes>
    </>
  )
}

export default App
