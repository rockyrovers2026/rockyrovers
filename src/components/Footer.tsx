import React from 'react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} Rocky Rovers. All rights reserved.</p>
                <nav>
                    <ul>
                        <li><a href="/research">Research</a></li>
                        <li><a href="/development">Development</a></li>
                        <li><a href="/gallery">Gallery</a></li>
                    </ul>
                </nav>
            </div>
        </footer>
    );
};

export default Footer;