import React, { useState } from 'react';
import { HashRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import EventPage from './pages/EventPage';
import RegistrationPage from './pages/RegistrationPage';
import LoginForm from './components/LoginForm';

const App = () => {
    const [loggedIn, setLoggedIn] = useState(false);
    const [registered, setRegistered] = useState(false);
    const [registrationDetails, setRegistrationDetails] = useState({});
    const [userEmail, setUserEmail] = useState('');

    const events = [
        { name: 'Musical carnival', date: '2024-12-25', location: 'Jaipur' },
        { name: 'Creative minds expo', date: '2025-01-01', location: 'Agra' },
        { name: 'Melody mania', date: '2025-02-14', location: 'Delhi' },
        { name: 'FutureTech Summit', date: '2025-02-20', location: 'Punjab' },
        { name: 'Healthy life expo', date: '2025-02-23', location: 'Ahmedabad' },
        { name: 'Entrepreneur Expo', date: '2025-02-25', location: 'Pune' },
        { name: 'Knowledge Quest', date: '2025-02-27', location: 'Nagpur' }
    ];

    const handleLogin = (email) => {
        setUserEmail(email);
        setLoggedIn(true);
    };

    const handleLogout = () => {
        setLoggedIn(false);
        setRegistered(false);
        setUserEmail('');
    };

    const handleRegistration = (details, navigate) => {
        setRegistrationDetails(details);
        setRegistered(true);
        navigate('/registration');
    };

    return (
        <Router>
            <header className="topbar">
                <span className="brand">EventDesk</span>
                {loggedIn && (
                    <span className="user">
                        {userEmail}
                        <button className="link" onClick={handleLogout}>Log out</button>
                    </span>
                )}
            </header>
            <div className="container">
                {!loggedIn ? (
                    <LoginForm onLogin={handleLogin} />
                ) : (
                    <Routes>
                        <Route path="/" element={<Navigate to="/events" />} />
                        <Route path="/events" element={<EventPage events={events} userEmail={userEmail} onRegister={handleRegistration} />} />
                        <Route path="/registration" element={registered ? <RegistrationPage details={registrationDetails} /> : <Navigate to="/events" />} />
                        <Route path="*" element={<Navigate to="/events" />} />
                    </Routes>
                )}
            </div>
        </Router>
    );
};

export default App;
