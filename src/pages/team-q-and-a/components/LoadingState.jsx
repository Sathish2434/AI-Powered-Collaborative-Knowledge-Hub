import React from 'react';
import Icon from '../../../components/AppIcon';

const LoadingState = ({ message = "AI is analyzing your question..." }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-8 animate-scale-in">
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Animated AI Icon */}
        <div className="relative">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center">
            <Icon name="Brain" size={24} className="text-accent" />
          </div>
          <div className="absolute inset-0 w-16 h-16 border-2 border-accent/20 rounded-full animate-spin border-t-accent"></div>
        </div>

        {/* Loading Message */}
        <div className="space-y-2">
          <h3 className="font-medium text-foreground">{message}</h3>
          <p className="text-sm text-text-secondary">
            Searching through your knowledge base...
          </p>
        </div>

        {/* Progress Indicators */}
        <div className="flex items-center space-x-4 text-xs text-text-secondary">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span>Analyzing question</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <span>Finding sources</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent/40 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
            <span>Generating answer</span>
          </div>
        </div>

        {/* Loading Bar */}
        <div className="w-full max-w-xs">
          <div className="w-full bg-muted rounded-full h-1">
            <div className="bg-accent h-1 rounded-full animate-pulse" style={{ width: '60%' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingState;