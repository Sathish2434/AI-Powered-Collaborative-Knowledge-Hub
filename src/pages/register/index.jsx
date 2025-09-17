import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import RegistrationForm from './components/RegistrationForm';
import TrustSignals from './components/TrustSignals';

const Register = () => {
  useEffect(() => {
    document.title = 'Register - KnowledgeHub';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/login" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <Icon name="BookOpen" size={20} color="white" />
              </div>
              <span className="text-xl font-semibold text-foreground">KnowledgeHub</span>
            </Link>

            {/* Login Link */}
            <Link 
              to="/login"
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors duration-200"
            >
              <Icon name="LogIn" size={16} />
              <span>Sign In</span>
            </Link>
          </div>
        </div>
      </header>
      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            
            {/* Left Column - Registration Form */}
            <div className="order-2 lg:order-1">
              <div className="max-w-md mx-auto lg:mx-0">
                {/* Form Header */}
                <div className="text-center lg:text-left mb-8">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Create Your Account
                  </h1>
                  <p className="text-text-secondary">
                    Join thousands of teams already using KnowledgeHub to organize and share knowledge effectively.
                  </p>
                </div>

                {/* Registration Form */}
                <div className="bg-surface border border-border rounded-xl p-6 lg:p-8 shadow-sm">
                  <RegistrationForm />
                </div>
              </div>
            </div>

            {/* Right Column - Trust Signals & Benefits */}
            <div className="order-1 lg:order-2">
              <div className="max-w-md mx-auto lg:mx-0 space-y-8">
                
                {/* Welcome Message */}
                <div className="text-center lg:text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                    <Icon name="Sparkles" size={14} />
                    <span>AI-Powered Knowledge Management</span>
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Transform How Your Team Shares Knowledge
                  </h2>
                  <p className="text-text-secondary leading-relaxed">
                    Create, organize, and discover knowledge with intelligent search, automatic summarization, and collaborative Q&A powered by AI.
                  </p>
                </div>

                {/* Key Features */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">What you'll get:</h3>
                  <div className="space-y-3">
                    {[
                      {
                        icon: 'Brain',
                        title: 'AI-Powered Summaries',
                        description: 'Automatic document summarization and intelligent tagging'
                      },
                      {
                        icon: 'Search',
                        title: 'Semantic Search',
                        description: 'Find information using natural language queries'
                      },
                      {
                        icon: 'MessageCircleQuestion',
                        title: 'Team Q&A',
                        description: 'Ask questions and get AI-generated answers from your knowledge base'
                      },
                      {
                        icon: 'Users',
                        title: 'Team Collaboration',
                        description: 'Share knowledge seamlessly across your organization'
                      }
                    ]?.map((feature, index) => (
                      <div 
                        key={feature?.title}
                        className="flex items-start space-x-3 animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                          <Icon name={feature?.icon} size={16} className="text-accent" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-foreground mb-1">
                            {feature?.title}
                          </h4>
                          <p className="text-xs text-text-secondary">
                            {feature?.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust Signals */}
                <TrustSignals />
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="border-t border-border bg-surface mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <Link to="/terms" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200">
                Terms of Service
              </Link>
              <Link to="/privacy" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200">
                Privacy Policy
              </Link>
              <Link to="/help" className="text-sm text-text-secondary hover:text-text-primary transition-colors duration-200">
                Help Center
              </Link>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-text-secondary">
                © {new Date()?.getFullYear()} KnowledgeHub. All rights reserved.
              </span>
              <div className="flex items-center space-x-1">
                <Icon name="Shield" size={14} className="text-success" />
                <span className="text-xs text-success font-medium">Secure</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Register;