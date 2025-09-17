import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentQuestions = ({ questions, onSelectQuestion, isLoading }) => {
  if (!questions || questions?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center">
          <Icon name="MessageCircleQuestion" size={48} className="text-muted-foreground mx-auto mb-3" />
          <h3 className="font-medium text-foreground mb-1">No recent questions</h3>
          <p className="text-sm text-text-secondary">
            Start by asking your first question above
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Clock" size={18} className="text-primary" />
        <h3 className="font-semibold text-foreground">Recent Questions</h3>
      </div>
      <div className="space-y-3">
        {questions?.map((question, index) => (
          <div 
            key={question?.id} 
            className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 micro-interaction animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center shrink-0 mt-0.5">
              <Icon name="User" size={14} className="text-text-secondary" />
            </div>

            <div className="flex-1 min-w-0">
              <button
                onClick={() => onSelectQuestion(question?.text)}
                disabled={isLoading}
                className="text-left w-full group"
              >
                <p className="text-sm text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
                  {question?.text}
                </p>
                <div className="flex items-center space-x-3 mt-1">
                  <span className="text-xs text-text-secondary font-mono">
                    {new Date(question.timestamp)?.toLocaleDateString()} at{' '}
                    {new Date(question.timestamp)?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  {question?.hasAnswer && (
                    <div className="flex items-center space-x-1">
                      <Icon name="CheckCircle" size={12} className="text-success" />
                      <span className="text-xs text-success">Answered</span>
                    </div>
                  )}
                </div>
              </button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => onSelectQuestion(question?.text)}
              disabled={isLoading}
              className="shrink-0"
            >
              <Icon name="RotateCcw" size={14} />
            </Button>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          iconName="ExternalLink"
          iconPosition="right"
        >
          View All Questions
        </Button>
      </div>
    </div>
  );
};

export default RecentQuestions;