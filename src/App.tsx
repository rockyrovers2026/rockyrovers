import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Research from './pages/Research';
import Development from './pages/Development';
import './styles/main.css';

const App: React.FC = () => {
    return (
        <Router>
            <div>
                <Header />
                <Switch>
                    <Route path="/" exact component={Home} />
                    <Route path="/research" component={Research} />
                    <Route path="/development" component={Development} />
                </Switch>
                <Footer />
            </div>
        </Router>
    );
};

export default App;