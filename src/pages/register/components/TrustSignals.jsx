import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols'
    },
    {
      icon: 'Lock',
      title: 'Data Privacy',
      description: 'Your data is encrypted and never shared with third parties'
    },
    {
      icon: 'CheckCircle',
      title: 'SSL Certified',
      description: 'Secure connection with 256-bit SSL encryption'
    },
    {
      icon: 'Users',
      title: 'Trusted by Teams',
      description: 'Join thousands of teams already using KnowledgeHub'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Security Badge */}
      <div className="flex items-center justify-center space-x-2 p-4 bg-success/10 border border-success/20 rounded-lg">
        <Icon name="ShieldCheck" size={20} className="text-success" />
        <span className="text-sm font-medium text-success">Secure Registration</span>
      </div>
      {/* Trust Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {trustFeatures?.map((feature, index) => (
          <div 
            key={feature?.title}
            className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg animate-fade-in"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Privacy Notice */}
      <div className="p-4 bg-muted/50 rounded-lg border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5 shrink-0" />
          <div className="flex-1">
            <h4 className="text-sm font-medium text-foreground mb-1">
              Privacy Commitment
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              We collect only the information necessary to provide our service. Your personal data is protected under GDPR and CCPA regulations. We never sell or share your information with third parties.
            </p>
          </div>
        </div>
      </div>
      {/* Contact Support */}
      <div className="text-center">
        <p className="text-xs text-text-secondary mb-2">
          Need help with registration?
        </p>
        <div className="flex items-center justify-center space-x-4">
          <a 
            href="mailto:support@knowledgehub.com" 
            className="flex items-center space-x-1 text-xs text-primary hover:underline"
          >
            <Icon name="Mail" size={12} />
            <span>Email Support</span>
          </a>
          <a 
            href="/help" 
            className="flex items-center space-x-1 text-xs text-primary hover:underline"
          >
            <Icon name="HelpCircle" size={12} />
            <span>Help Center</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;