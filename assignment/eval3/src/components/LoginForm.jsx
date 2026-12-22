import React, { useState } from 'react';

const LoginForm = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simple login validation for demonstration purposes
        if (email === 'user@example.com' && password === 'password') {
            onLogin(email);
        } else {
            setError('Invalid credentials');
        }
    };

    return (
        <form className="card narrow" onSubmit={handleSubmit}>
            <h2>Login</h2>
            <p className="hint">Demo account: user@example.com / password</p>
            <div className="field">
                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="field">
                <label>Password</label>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit">Login</button>
        </form>
    );
};

export default LoginForm;
