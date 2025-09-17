import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LoginHeader from './components/LoginHeader';
import LoginForm from './components/LoginForm';
import TrustSignals from './components/TrustSignals';
import DemoCredentials from './components/DemoCredentials';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  // Check if user is already logged in
  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      navigate('/dashboard');
    }
  }, [navigate]);

  // Handle demo credential selection
  const handleCredentialSelect = (credentials) => {
    setFormData(credentials);
    
    // Trigger form submission with selected credentials
    const event = new Event('submit', { bubbles: true, cancelable: true });
    const form = document.querySelector('form');
    if (form) {
      // Update form inputs
      const emailInput = form?.querySelector('input[name="email"]');
      const passwordInput = form?.querySelector('input[name="password"]');
      
      if (emailInput && passwordInput) {
        emailInput.value = credentials?.email;
        passwordInput.value = credentials?.password;
        
        // Dispatch change events to update React state
        emailInput?.dispatchEvent(new Event('input', { bubbles: true }));
        passwordInput?.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md mx-auto">
          {/* Header Section */}
          <LoginHeader />
          
          {/* Login Form */}
          <div className="bg-card rounded-xl shadow-modal border border-border p-8">
            <LoginForm />
          </div>
          
          {/* Demo Credentials */}
          <DemoCredentials onCredentialSelect={handleCredentialSelect} />
          
          {/* Trust Signals */}
          <TrustSignals />
        </div>
      </div>

      {/* Background Pattern */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Mobile Bottom Spacing */}
      <div className="h-16 md:hidden" />
    </div>
  );
};

export default LoginPage;