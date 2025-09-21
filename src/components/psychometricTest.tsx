import {

    PsychometricTestGenerator ,
} from "../AI_Setup/generateAiResponse.ts";
import {useLocation , useNavigate} from 'react-router-dom'
import LiquidEther from "../Utils/LiquidEther.tsx";
import {useEffect , useState} from "react";
import "../Styles/testWindow.css"
import type {Test} from "../Models/test.ts";
import Lottie from "lottie-react";
import {AnimatedList} from "../Utils/ScrollStack.tsx";
import type {StudentResponses} from "../Models/StudentResponses.ts";

export function PsychometricTest() {

    const location = useLocation();

    const [testQuestions, setTestQuestions] = useState<Test | null >(null)
    const [animationData, setAnimationData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined | any>("");
    const [option, setOption] = useState<string>("")
    const [responses, setResponses] = useState<StudentResponses[]>([]);
    const [submitLoading, setSubmitLoading] = useState<boolean>(false);
    // const [result, setResult] = useState<AIResponse | null>(null);
    // const [currentQuestion, setCurrentQuestion] = useState(0);

    console.log(location)

    useEffect ( () => {
        const questions = localStorage.getItem("testQuestions")
        if(!questions) return
        setTestQuestions ( JSON.parse(questions) )
    } , [] );

    useEffect(() => {
        // Convert .lottie to .json URL or use a JSON version
        fetch('https://lottie.host/6c033d77-dddf-4f7f-b382-acfc730227cd/XINdjHRHOu.json')
            .then(response => response.json())
            .then(data => setAnimationData(data))
            .catch(err => console.error('Error loading animation:', err));
    }, []);

    async function generateTest() {

        if(!location) return

        setLoading(true)
        setTestQuestions(null)

        const generator  = new PsychometricTestGenerator ()
        await generator?.generateCareerTest()
            .then((res)=> {
                localStorage.setItem("testQuestions", JSON.stringify(res) )
            })
            .then(()=>setLoading(false))
            .catch((err)=> setError(err))


        // await generateAiResponse(location.state?.age)
        //     .then((res)=> {
        //         localStorage.setItem("testQuestions", JSON.stringify(res))
        //         const result = localStorage.getItem("testQuestions")
        //
        //         if(!result) return
        //
        //         setTestQuestions(JSON.parse(result))
        //         // setTestQuestions ( res )
        //     })
        //     .then(()=>setLoading(false))
        //     .catch((err)=> {
        //         console.log(err)
        //         setError ( err )
        //     })


    }

    const navigate = useNavigate()

    async function submitAnwer() {
        console.log(responses)
        setSubmitLoading(true)
        const generator = new PsychometricTestGenerator();
        await generator.analyzeResponses(responses, testQuestions)
            .then((res)=> {
                localStorage.setItem("AIResponse",JSON.stringify(res))
            })
            .then(()=> {
                setSubmitLoading ( false )
            })
            .then(()=>{setTimeout(()=>{navigate("/result")})})
        // setResult(analysis);
    }

    // console.log(result)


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
                    error ?  <span className="text-danger"> { error } </span> : <>
                    {
                        testQuestions && Array.isArray(testQuestions?.questions) && testQuestions?.questions?.length > 0  ?
                            // {testQuestions.map((item, index) => (

                            <AnimatedList
                                items={testQuestions?.questions}
                                onItemSelect={(item, index) => console.log(item, index)}
                                showGradients={true}
                                enableArrowNavigation={true}
                                displayScrollbar={true}
                                setOption={setOption}
                                option={option}
                                setResponses={setResponses}
                                responses={responses}
                                submitAnwer={submitAnwer}
                                submitLoading={submitLoading}
                                generateTest={generateTest}
                            />

                            // ))}
                            : <button className="test_button  " onClick={generateTest}>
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

