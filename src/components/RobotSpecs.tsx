import React from 'react';

const RobotSpecs: React.FC = () => {
    return (
        <div className="robot-specs">
            <h2>Robot Specifications</h2>
            <ul>
                <li><strong>Model:</strong> Rocky Rover 1.0</li>
                <li><strong>Dimensions:</strong> 30cm x 30cm x 15cm</li>
                <li><strong>Weight:</strong> 1.5 kg</li>
                <li><strong>Power Source:</strong> Rechargeable Lithium-Ion Battery</li>
                <li><strong>Motors:</strong> 4 DC Motors with Encoders</li>
                <li><strong>Sensors:</strong> Ultrasonic, Infrared, and Color Sensors</li>
                <li><strong>Control System:</strong> Arduino Mega 2560</li>
                <li><strong>Communication:</strong> Bluetooth and Wi-Fi</li>
            </ul>
            <h3>Features</h3>
            <p>The Rocky Rover is designed for exploration and data collection in various environments. Key features include:</p>
            <ul>
                <li>Autonomous navigation capabilities</li>
                <li>Real-time data transmission</li>
                <li>Modular design for easy upgrades</li>
                <li>Obstacle detection and avoidance</li>
            </ul>
        </div>
    );
};

export default RobotSpecs;