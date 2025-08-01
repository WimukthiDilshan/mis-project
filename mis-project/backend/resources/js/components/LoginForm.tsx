import React, { useState } from 'react';

interface LoginFormData {
    email: string;
    password: string;
}

const LoginForm: React.FC = () => {
    const [formData, setFormData] = useState<LoginFormData>({
        email: '',
        password: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        setError(''); // Clear error when user starts typing
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        try {
            // TODO: Implement actual login logic with Laravel backend
            console.log('Login attempt:', formData);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            // For now, just show success message
            alert('Login functionality will be implemented with Laravel backend');
            
        } catch (err) {
            setError('Login failed. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {error && (
                <div style={{
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fecaca',
                    color: '#dc2626',
                    padding: '0.75rem 1rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem'
                }}>
                    {error}
                </div>
            )}
            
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
                    value={formData.email}
                    onChange={handleInputChange}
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
                    value={formData.password}
                    onChange={handleInputChange}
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

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center' }}>
                    <input
                        id="remember-me"
                        name="remember-me"
                        type="checkbox"
                        style={{ marginRight: '0.5rem' }}
                    />
                    <label htmlFor="remember-me" style={{
                        fontSize: '0.875rem',
                        color: '#374151'
                    }}>
                        Remember me
                    </label>
                </div>

                <div style={{ fontSize: '0.875rem' }}>
                    <a href="#" style={{
                        fontWeight: '500',
                        color: '#2563eb',
                        textDecoration: 'none'
                    }}>
                        Forgot password?
                    </a>
                </div>
            </div>

            <button
                type="submit"
                disabled={isLoading}
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    padding: '0.5rem 1rem',
                    border: '1px solid transparent',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'white',
                    backgroundColor: '#2563eb',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    opacity: isLoading ? 0.5 : 1
                }}
            >
                {isLoading ? (
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                        <svg style={{
                            animation: 'spin 1s linear infinite',
                            marginRight: '0.75rem',
                            height: '1.25rem',
                            width: '1.25rem',
                            color: 'white'
                        }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Signing in...
                    </div>
                ) : (
                    'Sign In'
                )}
            </button>
        </form>
    );
};

export default LoginForm; 