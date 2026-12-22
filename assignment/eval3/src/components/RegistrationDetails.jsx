import React from 'react';

const RegistrationDetails = ({ details }) => {
    return (
        <div className="card narrow">
            <h2>Registration Details</h2>
            <p className="success">You are registered!</p>
            <p><strong>Name:</strong> {details.name}</p>
            <p><strong>Email:</strong> {details.email}</p>
            <p><strong>Event:</strong> {details.event}</p>
        </div>
    );
};

export default RegistrationDetails;
