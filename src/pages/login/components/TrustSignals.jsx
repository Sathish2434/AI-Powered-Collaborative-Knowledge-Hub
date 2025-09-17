import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'SSL Encrypted',
      description: 'Your data is protected with 256-bit SSL encryption'
    },
    {
      icon: 'Lock',
      title: 'Secure Authentication',
      description: 'Multi-layer security protocols protect your account'
    },
    {
      icon: 'Eye',
      title: 'Privacy Protected',
      description: 'We never share your personal information'
    }
  ];

  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-muted/30 rounded-lg p-4">
        <div className="flex items-center justify-center space-x-2 mb-3">
          <Icon name="ShieldCheck" size={20} className="text-success" />
          <span className="text-sm font-medium text-foreground">Secure & Trusted</span>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {trustFeatures?.map((feature, index) => (
            <div 
              key={index} 
              className="flex items-start space-x-3 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-6 h-6 bg-success/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                <Icon name={feature?.icon} size={12} className="text-success" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-medium text-foreground">{feature?.title}</h4>
                <p className="text-xs text-text-secondary mt-0.5">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Security Badges */}
        <div className="flex items-center justify-center space-x-4 mt-4 pt-3 border-t border-border">
          <div className="flex items-center space-x-1">
            <Icon name="Certificate" size={14} className="text-primary" />
            <span className="text-xs text-text-secondary">ISO 27001</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Shield" size={14} className="text-primary" />
            <span className="text-xs text-text-secondary">GDPR Compliant</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Lock" size={14} className="text-primary" />
            <span className="text-xs text-text-secondary">SOC 2 Type II</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;