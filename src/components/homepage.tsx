import MagicBento from "../Utils/magicbento.tsx";
import Particles from "../Utils/particles.tsx";

export function Homepage() {
    return (
        <div style={{  position: 'relative' }} className="bg-black vh-100 w-100 ">
            <Particles
                particleColors={['#ffffff', '#ffffff']}
                particleCount={200}
                particleSpread={10}
                speed={0.1}
                particleBaseSize={100}
                moveParticlesOnHover={true}
                alphaParticles={false}
                disableRotation={false}
            />
            {/*<Dropdown>*/}
            {/*    <Dropdown.Toggle variant="success" id="dropdown-basic">*/}
            {/*        Dropdown Button*/}
            {/*    </Dropdown.Toggle>*/}

            {/*    <Dropdown.Menu className="d-flex flex-column">*/}
            {/*        <Dropdown.Item href="#/action-1">Action</Dropdown.Item>*/}
            {/*        <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>*/}
            {/*        <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>*/}
            {/*    </Dropdown.Menu>*/}
            {/*</Dropdown>*/}
            {/*<h1>Select your age</h1>*/}
            {/*<ButtonGroup className="d-flex flex-column align-items-center justify-content-center w-100 gap-3" >*/}
            {/*    <Button variant="primary" className="w-50 rounded-2">16 - 18</Button>*/}
            {/*    <Button variant="secondary" className="w-50 rounded-2">18 - 30</Button>*/}

            {/*</ButtonGroup>*/}

            <MagicBento
                textAutoHide={true}
                enableStars={true}
                enableSpotlight={true}
                enableBorderGlow={true}
                enableTilt={true}
                enableMagnetism={true}
                clickEffect={true}
                spotlightRadius={300}
                particleCount={12}
                glowColor="132, 0, 255"
                />
        </div>
    );
}

