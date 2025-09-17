import React from 'react';
import Icon from '../../../components/AppIcon';

const PasswordStrengthIndicator = ({ password, isVisible }) => {
  if (!isVisible || !password) return null;

  const requirements = [
    { id: 'length', text: 'At least 8 characters', test: (pwd) => pwd?.length >= 8 },
    { id: 'uppercase', text: 'One uppercase letter', test: (pwd) => /[A-Z]/?.test(pwd) },
    { id: 'lowercase', text: 'One lowercase letter', test: (pwd) => /[a-z]/?.test(pwd) },
    { id: 'number', text: 'One number', test: (pwd) => /\d/?.test(pwd) },
    { id: 'special', text: 'One special character', test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/?.test(pwd) }
  ];

  const metRequirements = requirements?.filter(req => req?.test(password));
  const strength = metRequirements?.length;

  const getStrengthColor = () => {
    if (strength < 2) return 'text-error';
    if (strength < 4) return 'text-warning';
    return 'text-success';
  };

  const getStrengthText = () => {
    if (strength < 2) return 'Weak';
    if (strength < 4) return 'Medium';
    return 'Strong';
  };

  const getStrengthBarColor = () => {
    if (strength < 2) return 'bg-error';
    if (strength < 4) return 'bg-warning';
    return 'bg-success';
  };

  return (
    <div className="mt-3 p-3 bg-muted/50 rounded-lg animate-slide-up">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-foreground">Password Strength</span>
        <span className={`text-sm font-medium ${getStrengthColor()}`}>
          {getStrengthText()}
        </span>
      </div>
      {/* Strength Bar */}
      <div className="w-full bg-border rounded-full h-2 mb-3">
        <div 
          className={`h-2 rounded-full transition-all duration-300 ${getStrengthBarColor()}`}
          style={{ width: `${(strength / requirements?.length) * 100}%` }}
        />
      </div>
      {/* Requirements List */}
      <div className="space-y-1">
        {requirements?.map((requirement) => {
          const isMet = requirement?.test(password);
          return (
            <div key={requirement?.id} className="flex items-center space-x-2">
              <Icon 
                name={isMet ? "CheckCircle" : "Circle"} 
                size={14} 
                className={isMet ? 'text-success' : 'text-muted-foreground'} 
              />
              <span className={`text-xs ${isMet ? 'text-success' : 'text-muted-foreground'}`}>
                {requirement?.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PasswordStrengthIndicator;