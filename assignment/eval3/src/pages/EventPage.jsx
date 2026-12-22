import React from 'react';
import { useNavigate } from 'react-router-dom';
import EventList from '../components/EventList';
import RegistrationForm from '../components/RegistrationForm';

const EventPage = ({ events, userEmail, onRegister }) => {
    const navigate = useNavigate();

    return (
        <div className="two-col">
            <EventList events={events} />
            <RegistrationForm
                events={events}
                defaultEmail={userEmail}
                onSubmit={(details) => onRegister(details, navigate)}
            />
        </div>
    );
};

export default EventPage;
