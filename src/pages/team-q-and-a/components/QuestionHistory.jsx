import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const QuestionHistory = ({ history, onSelectQuestion, onClearHistory }) => {
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  const filterOptions = [
    { value: 'all', label: 'All Questions' },
    { value: 'answered', label: 'Answered' },
    { value: 'unanswered', label: 'Unanswered' },
    { value: 'high_confidence', label: 'High Confidence' }
  ];

  const sortOptions = [
    { value: 'recent', label: 'Most Recent' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'confidence', label: 'By Confidence' }
  ];

  const filteredHistory = history?.filter(item => {
    if (filter === 'answered') return item?.hasAnswer;
    if (filter === 'unanswered') return !item?.hasAnswer;
    if (filter === 'high_confidence') return item?.confidence && item?.confidence >= 0.8;
    return true;
  })?.sort((a, b) => {
    if (sortBy === 'recent') return new Date(b.timestamp) - new Date(a.timestamp);
    if (sortBy === 'oldest') return new Date(a.timestamp) - new Date(b.timestamp);
    if (sortBy === 'confidence') return (b?.confidence || 0) - (a?.confidence || 0);
    return 0;
  });

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (!history || history?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="text-center">
          <Icon name="History" size={48} className="text-muted-foreground mx-auto mb-3" />
          <h3 className="font-medium text-foreground mb-1">No question history</h3>
          <p className="text-sm text-text-secondary">
            Your previous questions will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="History" size={18} className="text-primary" />
          <h3 className="font-semibold text-foreground">Question History</h3>
          <span className="text-sm text-text-secondary">({history?.length})</span>
        </div>

        <Button
          variant="ghost"
          size="sm"
          onClick={onClearHistory}
          iconName="Trash2"
          iconPosition="left"
        >
          Clear
        </Button>
      </div>
      {/* Filters */}
      <div className="p-4 border-b border-border space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Select
            label="Filter by"
            options={filterOptions}
            value={filter}
            onChange={setFilter}
            className="text-sm"
          />
          <Select
            label="Sort by"
            options={sortOptions}
            value={sortBy}
            onChange={setSortBy}
            className="text-sm"
          />
        </div>
      </div>
      {/* History List */}
      <div className="max-h-96 overflow-y-auto">
        {filteredHistory?.length === 0 ? (
          <div className="p-6 text-center">
            <p className="text-sm text-text-secondary">No questions match your filters</p>
          </div>
        ) : (
          <div className="p-2">
            {filteredHistory?.map((item, index) => (
              <div 
                key={item?.id} 
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 micro-interaction animate-fade-in"
                style={{ animationDelay: `${index * 25}ms` }}
              >
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center shrink-0 mt-1">
                  <Icon name="MessageCircleQuestion" size={14} className="text-text-secondary" />
                </div>

                <div className="flex-1 min-w-0">
                  <button
                    onClick={() => onSelectQuestion(item?.question)}
                    className="text-left w-full group"
                  >
                    <p className="text-sm text-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2 mb-1">
                      {item?.question}
                    </p>
                    
                    <div className="flex items-center space-x-3 text-xs text-text-secondary">
                      <span className="font-mono">{getTimeAgo(item?.timestamp)}</span>
                      
                      {item?.hasAnswer && (
                        <>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Icon name="CheckCircle" size={10} className="text-success" />
                            <span className="text-success">Answered</span>
                          </div>
                        </>
                      )}
                      
                      {item?.confidence && (
                        <>
                          <span>•</span>
                          <span className={`font-medium ${
                            item?.confidence >= 0.8 ? 'text-success' : 
                            item?.confidence >= 0.6 ? 'text-warning' : 'text-error'
                          }`}>
                            {Math.round(item?.confidence * 100)}% confidence
                          </span>
                        </>
                      )}
                    </div>
                  </button>
                </div>

                <div className="flex items-center space-x-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onSelectQuestion(item?.question)}
                    className="h-8 w-8"
                  >
                    <Icon name="RotateCcw" size={12} />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuestionHistory;