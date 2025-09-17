import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnswerCard = ({ answer, onFeedback }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [feedback, setFeedback] = useState(null);

  const handleFeedback = (type) => {
    setFeedback(type);
    if (onFeedback) {
      onFeedback(answer?.id, type);
    }
  };

  const getConfidenceColor = (confidence) => {
    if (confidence >= 0.8) return 'text-success';
    if (confidence >= 0.6) return 'text-warning';
    return 'text-error';
  };

  const getConfidenceLabel = (confidence) => {
    if (confidence >= 0.8) return 'High Confidence';
    if (confidence >= 0.6) return 'Medium Confidence';
    return 'Low Confidence';
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={16} className="text-accent" />
          </div>
          <div>
            <h3 className="font-medium text-foreground">AI Answer</h3>
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-1 ${getConfidenceColor(answer?.confidence)}`}>
                <Icon name="Target" size={12} />
                <span className="text-xs font-medium">
                  {getConfidenceLabel(answer?.confidence)}
                </span>
              </div>
              <span className="text-xs text-text-secondary">
                • Generated {new Date(answer.timestamp)?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <Icon name={isExpanded ? "ChevronUp" : "ChevronDown"} size={16} />
        </Button>
      </div>
      {/* Question */}
      <div className="px-4 py-3 bg-muted/30">
        <div className="flex items-start space-x-2">
          <Icon name="MessageCircleQuestion" size={16} className="text-primary mt-0.5 shrink-0" />
          <p className="text-sm font-medium text-foreground">{answer?.question}</p>
        </div>
      </div>
      {/* Answer Content */}
      {isExpanded && (
        <div className="p-4 space-y-4">
          <div className="prose prose-sm max-w-none">
            <div className="text-foreground leading-relaxed whitespace-pre-wrap">
              {answer?.response}
            </div>
          </div>

          {/* Source Documents */}
          {answer?.sources && answer?.sources?.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} className="text-primary" />
                <h4 className="font-medium text-foreground">Source Documents</h4>
              </div>

              <div className="grid gap-2">
                {answer?.sources?.map((source, index) => (
                  <Link
                    key={source?.id}
                    to={`/document/${source?.id}`}
                    className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors duration-200 micro-interaction group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name="FileText" size={14} className="text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                          {source?.title}
                        </p>
                        <div className="flex items-center space-x-2 text-xs text-text-secondary">
                          <span>Relevance: {Math.round(source?.relevance * 100)}%</span>
                          <span>•</span>
                          <span>By {source?.author}</span>
                        </div>
                      </div>
                    </div>
                    <Icon name="ExternalLink" size={14} className="text-text-secondary group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Feedback Section */}
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">Was this helpful?</span>
              <div className="flex items-center space-x-1">
                <Button
                  variant={feedback === 'helpful' ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleFeedback('helpful')}
                  iconName="ThumbsUp"
                  className="h-8"
                >
                  {feedback === 'helpful' ? 'Helpful' : ''}
                </Button>
                <Button
                  variant={feedback === 'not_helpful' ? "destructive" : "ghost"}
                  size="sm"
                  onClick={() => handleFeedback('not_helpful')}
                  iconName="ThumbsDown"
                  className="h-8"
                >
                  {feedback === 'not_helpful' ? 'Not Helpful' : ''}
                </Button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                iconName="Share2"
                iconPosition="left"
              >
                Share
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Copy"
                iconPosition="left"
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnswerCard;