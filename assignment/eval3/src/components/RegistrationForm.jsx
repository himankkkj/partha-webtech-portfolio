import React, { useState } from 'react';

const RegistrationForm = ({ events, defaultEmail = '', onSubmit }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState(defaultEmail);
    const [event, setEvent] = useState(events[0]?.name || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ name, email, event });
    };

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h2>Register for an Event</h2>
            <div className="field">
                <label>Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="field">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="field">
                <label>Event</label>
                <select value={event} onChange={(e) => setEvent(e.target.value)} required>
                    {events.map((event, index) => (
                        <option key={index} value={event.name}>{event.name}</option>
                    ))}
                </select>
            </div>
            <button type="submit">Submit</button>
        </form>
    );
};

export default RegistrationForm;
