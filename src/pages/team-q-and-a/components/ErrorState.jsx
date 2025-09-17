import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ErrorState = ({ 
  error, 
  onRetry, 
  onGoBack,
  type = 'general' // 'general', 'no_results', 'network'
}) => {
  const getErrorContent = () => {
    switch (type) {
      case 'no_results':
        return {
          icon: 'SearchX',
          title: 'No relevant information found',
          message: 'I couldn\'t find any documents that match your question. Try rephrasing your question or asking about different topics.',
          suggestions: [
            'Make your question more specific',
            'Check for typos in your question',
            'Try asking about topics covered in your documents'
          ]
        };
      case 'network':
        return {
          icon: 'WifiOff',
          title: 'Connection error',
          message: 'Unable to connect to the AI service. Please check your internet connection and try again.',
          suggestions: [
            'Check your internet connection',
            'Try refreshing the page',
            'Contact support if the problem persists'
          ]
        };
      default:
        return {
          icon: 'AlertTriangle',
          title: 'Something went wrong',
          message: error || 'An unexpected error occurred while processing your question. Please try again.',
          suggestions: [
            'Try asking your question again',
            'Simplify your question',
            'Contact support if the issue continues'
          ]
        };
    }
  };

  const errorContent = getErrorContent();

  return (
    <div className="bg-card border border-border rounded-lg p-8 animate-scale-in">
      <div className="flex flex-col items-center text-center space-y-6">
        {/* Error Icon */}
        <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center">
          <Icon name={errorContent?.icon} size={24} className="text-error" />
        </div>

        {/* Error Content */}
        <div className="space-y-2 max-w-md">
          <h3 className="font-semibold text-foreground text-lg">{errorContent?.title}</h3>
          <p className="text-text-secondary leading-relaxed">
            {errorContent?.message}
          </p>
        </div>

        {/* Suggestions */}
        {errorContent?.suggestions && (
          <div className="w-full max-w-md">
            <h4 className="font-medium text-foreground mb-3 text-left">Try these suggestions:</h4>
            <ul className="space-y-2 text-left">
              {errorContent?.suggestions?.map((suggestion, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm text-text-secondary">
                  <Icon name="CheckCircle" size={14} className="text-success mt-0.5 shrink-0" />
                  <span>{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          {onRetry && (
            <Button
              variant="default"
              onClick={onRetry}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Try Again
            </Button>
          )}
          
          {onGoBack && (
            <Button
              variant="outline"
              onClick={onGoBack}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Go Back
            </Button>
          )}
        </div>

        {/* Help Link */}
        <div className="pt-4 border-t border-border w-full">
          <Button
            variant="ghost"
            size="sm"
            iconName="HelpCircle"
            iconPosition="left"
          >
            Need help? Contact support
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ErrorState;