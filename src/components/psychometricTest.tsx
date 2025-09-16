import {generateAiResponse} from "../AI_Setup/generateAiResponse.ts";
import { useLocation } from 'react-router-dom'
import LiquidEther from "../Utils/LiquidEther.tsx";
import {useEffect , useState} from "react";
import "../Styles/testWindow.css"
import type {Test} from "../Models/test.ts";
import Lottie from "lottie-react";
import {AnimatedList} from "../Utils/ScrollStack.tsx";

export function PsychometricTest() {

    const location = useLocation();

    const [testQuestions, setTestQuestions] = useState<Test[] | null>(null)
    const [animationData, setAnimationData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined | any>("");

    console.log(location)

    useEffect(() => {
        // Convert .lottie to .json URL or use a JSON version
        fetch('https://lottie.host/6c033d77-dddf-4f7f-b382-acfc730227cd/XINdjHRHOu.json')
            .then(response => response.json())
            .then(data => setAnimationData(data))
            .catch(err => console.error('Error loading animation:', err));
    }, []);

    async function Test() {

        if(!location) return

        setLoading(true)
        await generateAiResponse(location.state?.age)
            .then((res)=> {
                localStorage.setItem("testQuestions", JSON.stringify(res))
                const result = localStorage.getItem("testQuestions")

                if(!result) return

                setTestQuestions(JSON.parse(result))
                // setTestQuestions ( res )
            })
            .then(()=>setLoading(false))
            .catch((err)=>setError(err as string))


    }

    console.log(testQuestions)

    // const items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6', 'Item 7', 'Item 8', 'Item 9', 'Item 10'];

    return (
        <div style={{  position: 'relative' }} className="bg-black vh-100 w-100 ">
            <LiquidEther
                colors={[ '#5227FF', '#FF9FFC', '#B19EEF' ]}
                mouseForce={20}
                cursorSize={100}
                isViscous={false}
                viscous={30}
                iterationsViscous={32}
                iterationsPoisson={32}
                resolution={0.5}
                isBounce={false}
                autoDemo={true}
                autoSpeed={0.5}
                autoIntensity={2.2}
                takeoverDuration={0.25}
                autoResumeDelay={3000}
                autoRampDuration={0.6}
            />


            <div className="position-absolute top-50 start-50 translate-middle ">

                {
                    error ?  <span className="text-danger">error</span> : <>
                    {
                        testQuestions ?
                            // {testQuestions.map((item, index) => (

                            <AnimatedList
                                items={testQuestions}
                                onItemSelect={(item, index) => console.log(item, index)}
                                showGradients={true}
                                enableArrowNavigation={true}
                                displayScrollbar={true}
                            />

                            // ))}
                            : <button className="test_button  " onClick={Test}>
                                { loading && animationData ?
                                    <Lottie
                                        animationData={animationData}
                                        loop
                                        autoplay
                                        style={{ maxWidth: "100px" }}
                                    /> : "Start testing" }
                            </button>
                    }
                    </>
                }

            </div>

            {/*<Button onClick={Test}>Start Testing</Button>*/}
        </div>


    );
}

