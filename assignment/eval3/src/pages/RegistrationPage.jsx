import React from 'react';
import { Link } from 'react-router-dom';
import RegistrationDetails from '../components/RegistrationDetails';

const RegistrationPage = ({ details }) => {
    return (
        <div>
            <RegistrationDetails details={details} />
            <p className="center"><Link to="/events">Back to events</Link></p>
        </div>
    );
};

export default RegistrationPage;
