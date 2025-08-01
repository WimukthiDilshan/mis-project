import React, { useState, useEffect } from 'react';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Particle interaction effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const particles = document.querySelectorAll('.particle');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.5;
        (particle as HTMLElement).style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    return () => document.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setIsSuccess(false);

    try {
      // Simulate API call - replace with actual Laravel backend endpoint
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // For now, just simulate success
      setIsSuccess(true);
      
      // Reset form after success
      setTimeout(() => {
        alert('Login functionality will be implemented with Laravel backend');
        setIsLoading(false);
        setIsSuccess(false);
      }, 1000);
      
    } catch (error) {
      console.error('Login error:', error);
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Animated background particles */}
      <div className="particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>
      
      <div className="main-container">
        {/* Logo Section */}
        <div className="logo-section">
          <div className="logo-container">
            <div className="university-logo">
              <img 
                src="/university-logo.jpeg" 
                alt="Southern University Logo" 
                className="logo-image"
              />
            </div>
            
            <div className="logo-text">
              <h2>University of Ruhuna</h2>
              <p>Faculty of Engineering</p>
            </div>
          </div>
        </div>
        
        {/* Login Section */}
        <div className="login-section">
          <div className="login-container">
            <div className="header">
              <h1>Engineering Faculty</h1>
              <h2>Hapugala</h2>
              <p>Management Information System</p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter your password"
                />
              </div>
              
              <div className="form-options">
                <div className="remember-me">
                  <input
                    type="checkbox"
                    id="remember"
                    name="remember"
                    checked={formData.remember}
                    onChange={handleInputChange}
                  />
                  <label htmlFor="remember">Remember me</label>
                </div>
                <div className="forgot-password">
                  <a href="#">Forgot password?</a>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="submit-btn" 
                disabled={isLoading}
                style={{
                  background: isSuccess 
                    ? 'linear-gradient(135deg, #48bb78, #38a169)' 
                    : 'linear-gradient(135deg, #667eea, #764ba2)'
                }}
              >
                {isLoading ? (
                  <>
                    <span className="loading"></span> Signing in...
                  </>
                ) : isSuccess ? (
                  '✓ Success!'
                ) : (
                  'Sign In'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default App; 