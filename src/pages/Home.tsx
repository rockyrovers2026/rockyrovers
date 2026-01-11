import React from 'react';
import ProjectGallery from '../components/ProjectGallery';
import RobotSpecs from '../components/RobotSpecs';

const Home: React.FC = () => {
    return (
        <div>
            <h1>Welcome to the Rocky Rovers Team!</h1>
            <p>
                We are excited to showcase our research projects and robotics development for the FLL Unearthed competition.
            </p>
            <h2>Our Projects</h2>
            <ProjectGallery />
            <h2>Robot Specifications</h2>
            <RobotSpecs />
        </div>
    );
};

export default Home;