import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';


const QuestionInput = ({ onAskQuestion, isLoading }) => {
  const [question, setQuestion] = useState('');

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (question?.trim() && !isLoading) {
      onAskQuestion(question?.trim());
      setQuestion('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <div className="flex items-center space-x-3 mb-4">
        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
          <Icon name="MessageCircleQuestion" size={20} className="text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Ask Your Question</h2>
          <p className="text-sm text-text-secondary">Get AI-powered answers from your team's knowledge base</p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={question}
            onChange={(e) => setQuestion(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="What would you like to know? Ask anything about your documents..."
            className="w-full min-h-[120px] p-4 bg-input border border-border rounded-lg text-base resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            disabled={isLoading}
          />
          <div className="absolute bottom-3 right-3 text-xs text-text-secondary">
            {question?.length}/500
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="Brain" size={16} className="text-accent" />
              <span>AI-powered search</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <Icon name="FileText" size={16} />
              <span>Sources included</span>
            </div>
          </div>

          <Button
            type="submit"
            variant="default"
            disabled={!question?.trim() || isLoading}
            loading={isLoading}
            iconName="Send"
            iconPosition="right"
          >
            Ask Question
          </Button>
        </div>
      </form>
      <div className="mt-4 p-3 bg-muted/50 rounded-lg">
        <p className="text-xs text-text-secondary">
          💡 <strong>Pro tip:</strong> Be specific in your questions for better results. 
          Try "How do we handle customer complaints?" instead of "Customer service"
        </p>
      </div>
    </div>
  );
};

export default QuestionInput;