import React from 'react';

const EventList = ({ events }) => {
    return (
        <div className="card">
            <h2>Event List</h2>
            <ul className="events">
                {events.map((event, index) => (
                    <li key={index}>
                        <strong>{event.name}</strong>
                        <span>{event.date} at {event.location}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default EventList;
