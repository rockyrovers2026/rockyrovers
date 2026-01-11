import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
    return (
        <header className="header">
            <h1 className="header-title">Rocky Rovers</h1>
            <nav className="header-nav">
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/research">Research</Link></li>
                    <li><Link to="/development">Development</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;