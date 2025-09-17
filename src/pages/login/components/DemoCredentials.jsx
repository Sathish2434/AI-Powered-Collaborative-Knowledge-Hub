import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const DemoCredentials = ({ onCredentialSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const demoAccounts = [
    {
      role: 'Admin',
      email: 'admin@knowledgehub.com',
      password: 'admin123',
      description: 'Full system access with document management',
      icon: 'Crown',
      color: 'text-error'
    },
    {
      role: 'Manager',
      email: 'manager@knowledgehub.com',
      password: 'manager123',
      description: 'Team management and document oversight',
      icon: 'Users',
      color: 'text-warning'
    },
    {
      role: 'User',
      email: 'user@knowledgehub.com',
      password: 'user123',
      description: 'Standard user with document creation',
      icon: 'User',
      color: 'text-success'
    }
  ];

  const handleCredentialClick = (account) => {
    if (onCredentialSelect) {
      onCredentialSelect({
        email: account?.email,
        password: account?.password
      });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      <div className="bg-accent/5 border border-accent/20 rounded-lg overflow-hidden">
        {/* Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between p-4 text-left hover:bg-accent/10 transition-colors duration-200"
        >
          <div className="flex items-center space-x-2">
            <Icon name="TestTube" size={16} className="text-accent" />
            <span className="text-sm font-medium text-foreground">Demo Credentials</span>
          </div>
          <Icon 
            name={isExpanded ? "ChevronUp" : "ChevronDown"} 
            size={16} 
            className="text-accent transition-transform duration-200" 
          />
        </button>

        {/* Expandable Content */}
        {isExpanded && (
          <div className="border-t border-accent/20 animate-slide-up">
            <div className="p-4 space-y-3">
              <p className="text-xs text-text-secondary mb-3">
                Click any account below to auto-fill the login form:
              </p>
              
              {demoAccounts?.map((account, index) => (
                <button
                  key={index}
                  onClick={() => handleCredentialClick(account)}
                  className="w-full flex items-start space-x-3 p-3 rounded-lg border border-border hover:border-accent/30 hover:bg-accent/5 transition-all duration-200 micro-interaction text-left"
                >
                  <div className={`w-8 h-8 bg-muted rounded-lg flex items-center justify-center shrink-0 ${account?.color}`}>
                    <Icon name={account?.icon} size={16} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-foreground">{account?.role}</span>
                      <div className="w-1 h-1 bg-text-secondary rounded-full" />
                      <span className="text-xs text-text-secondary font-mono">{account?.email}</span>
                    </div>
                    <p className="text-xs text-text-secondary">{account?.description}</p>
                  </div>
                  
                  <Icon name="ArrowRight" size={14} className="text-text-secondary shrink-0 mt-1" />
                </button>
              ))}
            </div>
            
            <div className="px-4 pb-4">
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <Icon name="AlertTriangle" size={14} className="text-warning shrink-0 mt-0.5" />
                  <p className="text-xs text-warning">
                    These are demo credentials for testing purposes only. In production, use your actual account credentials.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DemoCredentials;