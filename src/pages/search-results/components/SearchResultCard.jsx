import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchResultCard = ({ 
  document, 
  searchQuery = '', 
  isSemanticSearch = false,
  relevanceScore = 0,
  onViewDocument,
  onAIAnalyze
}) => {
  const highlightText = (text, query) => {
    if (!query || !text) return text;
    
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text?.split(regex);
    
    return parts?.map((part, index) => 
      regex?.test(part) ? (
        <mark key={index} className="bg-accent/20 text-accent-foreground font-medium px-1 rounded">
          {part}
        </mark>
      ) : part
    );
  };

  const getRelevanceColor = (score) => {
    if (score >= 0.8) return 'text-success bg-success/10';
    if (score >= 0.6) return 'text-warning bg-warning/10';
    return 'text-secondary bg-secondary/10';
  };

  const getRelevanceLabel = (score) => {
    if (score >= 0.8) return 'High';
    if (score >= 0.6) return 'Medium';
    return 'Low';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-all duration-200 micro-interaction">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <Link 
            to={`/document/${document?.id}`}
            className="block group"
          >
            <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors duration-200 line-clamp-2">
              {highlightText(document?.title, searchQuery)}
            </h3>
          </Link>
          
          <div className="flex items-center space-x-3 mt-2">
            <div className="flex items-center space-x-1 text-sm text-text-secondary">
              <Icon name="User" size={14} />
              <span>{document?.author}</span>
            </div>
            
            <div className="flex items-center space-x-1 text-sm text-text-secondary">
              <Icon name="Calendar" size={14} />
              <span>{new Date(document.createdAt)?.toLocaleDateString()}</span>
            </div>
            
            {isSemanticSearch && (
              <div className={`flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getRelevanceColor(relevanceScore)}`}>
                <Icon name="Target" size={12} />
                <span>{getRelevanceLabel(relevanceScore)} Match</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDocument?.(document)}
            iconName="ExternalLink"
            iconPosition="left"
          >
            View
          </Button>
          
          {document?.aiSummary && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onAIAnalyze?.(document)}
              iconName="Brain"
              iconPosition="left"
            >
              AI Analyze
            </Button>
          )}
        </div>
      </div>
      {/* Content Preview */}
      <div className="mb-4">
        <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
          {highlightText(document?.content || document?.summary || "No preview available", searchQuery)}
        </p>
      </div>
      {/* AI Summary (if available) */}
      {document?.aiSummary && (
        <div className="mb-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Brain" size={14} className="text-accent" />
            <span className="text-xs font-medium text-accent">AI Summary</span>
          </div>
          <p className="text-sm text-text-secondary line-clamp-2">
            {highlightText(document?.aiSummary, searchQuery)}
          </p>
        </div>
      )}
      {/* Tags */}
      {document?.tags && document?.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {document?.tags?.slice(0, 5)?.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-md"
            >
              <Icon name="Tag" size={10} className="mr-1" />
              {highlightText(tag, searchQuery)}
            </span>
          ))}
          {document?.tags?.length > 5 && (
            <span className="text-xs text-text-secondary">
              +{document?.tags?.length - 5} more
            </span>
          )}
        </div>
      )}
      {/* Semantic Context (for semantic search) */}
      {isSemanticSearch && document?.semanticContext && (
        <div className="pt-3 border-t border-border">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Lightbulb" size={14} className="text-warning" />
            <span className="text-xs font-medium text-warning">Why this matches</span>
          </div>
          <p className="text-xs text-text-secondary">
            {document?.semanticContext}
          </p>
        </div>
      )}
      {/* Footer Actions */}
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-4 text-xs text-text-secondary">
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={12} />
            <span>{document?.views || 0} views</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Icon name="MessageCircle" size={12} />
            <span>{document?.comments || 0} comments</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={12} />
            <span>Updated {new Date(document.updatedAt)?.toLocaleDateString()}</span>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {/* Handle bookmark */}}
          >
            <Icon name="Bookmark" size={14} />
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {/* Handle share */}}
          >
            <Icon name="Share2" size={14} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SearchResultCard;