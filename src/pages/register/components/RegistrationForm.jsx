import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';
import PasswordStrengthIndicator from './PasswordStrengthIndicator';

const RegistrationForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    subscribeNewsletter: false
  });
  
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex?.test(email);
  };

  const validatePassword = (password) => {
    const requirements = [
      { test: (pwd) => pwd?.length >= 8, message: 'Password must be at least 8 characters' },
      { test: (pwd) => /[A-Z]/?.test(pwd), message: 'Password must contain uppercase letter' },
      { test: (pwd) => /[a-z]/?.test(pwd), message: 'Password must contain lowercase letter' },
      { test: (pwd) => /\d/?.test(pwd), message: 'Password must contain a number' },
      { test: (pwd) => /[!@#$%^&*(),.?":{}|<>]/?.test(pwd), message: 'Password must contain special character' }
    ];
    
    const failedRequirement = requirements?.find(req => !req?.test(password));
    return failedRequirement ? failedRequirement?.message : null;
  };

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData?.fullName?.trim()?.length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email validation
    if (!formData?.email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData?.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData?.password) {
      newErrors.password = 'Password is required';
    } else {
      const passwordError = validatePassword(formData?.password);
      if (passwordError) {
        newErrors.password = passwordError;
      }
    }

    // Confirm Password validation
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Terms agreement validation
    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Show password strength indicator when user starts typing password
    if (field === 'password') {
      setShowPasswordStrength(value?.length > 0);
    }
  };

  const handleInputBlur = (field) => {
    setTouchedFields(prev => ({ ...prev, [field]: true }));
    
    // Validate individual field on blur
    if (field === 'email' && formData?.email && !validateEmail(formData?.email)) {
      setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }));
    }
    
    if (field === 'confirmPassword' && formData?.confirmPassword && formData?.password !== formData?.confirmPassword) {
      setErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful registration
      console.log('Registration successful:', {
        fullName: formData?.fullName,
        email: formData?.email,
        subscribeNewsletter: formData?.subscribeNewsletter
      });
      
      // Navigate to dashboard or email verification
      navigate('/dashboard');
    } catch (error) {
      setErrors({ submit: 'Registration failed. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Full Name */}
      <Input
        label="Full Name"
        type="text"
        placeholder="Enter your full name"
        value={formData?.fullName}
        onChange={(e) => handleInputChange('fullName', e?.target?.value)}
        onBlur={() => handleInputBlur('fullName')}
        error={errors?.fullName}
        required
        className="animate-fade-in"
      />
      {/* Email */}
      <Input
        label="Email Address"
        type="email"
        placeholder="Enter your email address"
        value={formData?.email}
        onChange={(e) => handleInputChange('email', e?.target?.value)}
        onBlur={() => handleInputBlur('email')}
        error={errors?.email}
        description="We'll use this email for account verification and important updates"
        required
        className="animate-fade-in"
        style={{ animationDelay: '100ms' }}
      />
      {/* Password */}
      <div className="animate-fade-in" style={{ animationDelay: '200ms' }}>
        <Input
          label="Password"
          type="password"
          placeholder="Create a strong password"
          value={formData?.password}
          onChange={(e) => handleInputChange('password', e?.target?.value)}
          onFocus={() => setShowPasswordStrength(true)}
          error={errors?.password}
          required
        />
        <PasswordStrengthIndicator 
          password={formData?.password} 
          isVisible={showPasswordStrength}
        />
      </div>
      {/* Confirm Password */}
      <Input
        label="Confirm Password"
        type="password"
        placeholder="Confirm your password"
        value={formData?.confirmPassword}
        onChange={(e) => handleInputChange('confirmPassword', e?.target?.value)}
        onBlur={() => handleInputBlur('confirmPassword')}
        error={errors?.confirmPassword}
        required
        className="animate-fade-in"
        style={{ animationDelay: '300ms' }}
      />
      {/* Terms Agreement */}
      <div className="animate-fade-in" style={{ animationDelay: '400ms' }}>
        <Checkbox
          label={
            <span className="text-sm">
              I agree to the{' '}
              <Link to="/terms" className="text-primary hover:underline font-medium">
                Terms of Service
              </Link>
              {' '}and{' '}
              <Link to="/privacy" className="text-primary hover:underline font-medium">
                Privacy Policy
              </Link>
            </span>
          }
          checked={formData?.agreeToTerms}
          onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
          error={errors?.agreeToTerms}
          required
        />
      </div>
      {/* Newsletter Subscription */}
      <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
        <Checkbox
          label="Subscribe to our newsletter for product updates and tips"
          description="You can unsubscribe at any time"
          checked={formData?.subscribeNewsletter}
          onChange={(e) => handleInputChange('subscribeNewsletter', e?.target?.checked)}
        />
      </div>
      {/* Submit Error */}
      {errors?.submit && (
        <div className="flex items-center space-x-2 p-3 bg-error/10 border border-error/20 rounded-lg animate-slide-up">
          <Icon name="AlertCircle" size={16} className="text-error" />
          <span className="text-sm text-error">{errors?.submit}</span>
        </div>
      )}
      {/* Submit Button */}
      <Button
        type="submit"
        variant="default"
        size="lg"
        fullWidth
        loading={isLoading}
        iconName="UserPlus"
        iconPosition="left"
        className="animate-fade-in"
        style={{ animationDelay: '600ms' }}
      >
        {isLoading ? 'Creating Account...' : 'Create Account'}
      </Button>
      {/* Login Link */}
      <div className="text-center animate-fade-in" style={{ animationDelay: '700ms' }}>
        <p className="text-sm text-text-secondary">
          Already have an account?{' '}
          <Link 
            to="/login" 
            className="text-primary hover:underline font-medium transition-colors duration-200"
          >
            Sign in here
          </Link>
        </p>
      </div>
    </form>
  );
};

export default RegistrationForm;