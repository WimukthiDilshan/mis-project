import React from 'react';
import ReactDOM from 'react-dom/client';

console.log('React app is loading...');

const App: React.FC = () => {
    console.log('App component is rendering...');
    
    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
        }}>
            <div style={{ maxWidth: '28rem', width: '100%' }}>
                <div style={{
                    backgroundColor: 'white',
                    borderRadius: '0.5rem',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                    padding: '2rem'
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <h1 style={{
                            fontSize: '1.875rem',
                            fontWeight: 'bold',
                            color: '#111827',
                            marginBottom: '0.5rem'
                        }}>
                            Engineering Faculty
                        </h1>
                        <h2 style={{
                            fontSize: '1.25rem',
                            fontWeight: '600',
                            color: '#2563eb',
                            marginBottom: '0.25rem'
                        }}>
                            Hapugala
                        </h2>
                        <p style={{ color: '#6b7280' }}>
                            Management Information System
                        </p>
                    </div>
                    
                    {/* Simple login form without component import */}
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div>
                            <label htmlFor="email" style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                color: '#374151',
                                marginBottom: '0.5rem'
                            }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.5rem 0.75rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.875rem',
                                    outline: 'none'
                                }}
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label htmlFor="password" style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                color: '#374151',
                                marginBottom: '0.5rem'
                            }}>
                                Password
                            </label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.5rem 0.75rem',
                                    border: '1px solid #d1d5db',
                                    borderRadius: '0.375rem',
                                    fontSize: '0.875rem',
                                    outline: 'none'
                                }}
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            style={{
                                width: '100%',
                                padding: '0.5rem 1rem',
                                border: '1px solid transparent',
                                borderRadius: '0.375rem',
                                fontSize: '0.875rem',
                                fontWeight: '500',
                                color: 'white',
                                backgroundColor: '#2563eb',
                                cursor: 'pointer'
                            }}
                        >
                            Sign In
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

console.log('Looking for app element...');
const appElement = document.getElementById('app');
console.log('App element found:', appElement);

if (appElement) {
    console.log('Creating React root...');
    const root = ReactDOM.createRoot(appElement);
    
    console.log('Rendering React app...');
    root.render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
    console.log('React app rendered successfully!');
} else {
    console.error('App element not found!');
} 