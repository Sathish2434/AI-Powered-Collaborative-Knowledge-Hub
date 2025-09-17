import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import DocumentActionMenu from '../../../components/ui/DocumentActionMenu';

const DocumentCard = ({ 
  document, 
  onAISummarize, 
  onAITagGenerate, 
  onEdit, 
  onDelete, 
  onShare,
  onDuplicate,
  onExport,
  onAIAnalyze,
  className = "" 
}) => {
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [isLoadingTags, setIsLoadingTags] = useState(false);

  const handleAISummarize = async () => {
    setIsLoadingSummary(true);
    try {
      await onAISummarize(document);
    } catch (error) {
      console.error('AI summarization failed:', error);
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const handleAITagGenerate = async () => {
    setIsLoadingTags(true);
    try {
      await onAITagGenerate(document);
    } catch (error) {
      console.error('AI tag generation failed:', error);
    } finally {
      setIsLoadingTags(false);
    }
  };

  const getRelativeTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const getDocumentTypeIcon = (type) => {
    switch (type) {
      case 'presentation': return 'Presentation';
      case 'spreadsheet': return 'Sheet';
      case 'pdf': return 'FileText';
      case 'image': return 'Image';
      default: return 'FileText';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all duration-200 micro-interaction group ${className}`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3 flex-1 min-w-0">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
            <Icon 
              name={getDocumentTypeIcon(document?.type)} 
              size={20} 
              className="text-primary" 
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <Link 
              to={`/document/${document?.id}`}
              className="block group-hover:text-primary transition-colors duration-200"
            >
              <h3 className="font-semibold text-foreground text-lg leading-tight mb-1 line-clamp-2">
                {document?.title}
              </h3>
            </Link>
            
            <div className="flex items-center space-x-2 text-sm text-text-secondary">
              <span>by {document?.author}</span>
              <span>•</span>
              <span>{getRelativeTime(document?.updatedAt)}</span>
              {document?.isNew && (
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                  <span className="text-success font-medium">New</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <DocumentActionMenu
          document={document}
          onEdit={onEdit}
          onDelete={onDelete}
          onShare={onShare}
          onDuplicate={onDuplicate}
          onExport={onExport}
          onAIAnalyze={onAIAnalyze}
        />
      </div>
      {/* Summary */}
      <div className="mb-4">
        {document?.summary ? (
          <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
            {document?.summary}
          </p>
        ) : (
          <div className="flex items-center space-x-2 text-text-secondary text-sm">
            <Icon name="AlertCircle" size={16} />
            <span>No summary available</span>
          </div>
        )}
      </div>
      {/* Tags */}
      <div className="mb-4">
        {document?.tags && document?.tags?.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {document?.tags?.slice(0, 4)?.map((tag, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20"
              >
                {tag}
              </span>
            ))}
            {document?.tags?.length > 4 && (
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                +{document?.tags?.length - 4} more
              </span>
            )}
          </div>
        ) : (
          <div className="flex items-center space-x-2 text-text-secondary text-sm">
            <Icon name="Tag" size={16} />
            <span>No tags available</span>
          </div>
        )}
      </div>
      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={16} />
            <span>{document?.views || 0}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="MessageCircle" size={16} />
            <span>{document?.comments || 0}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Share2" size={16} />
            <span>{document?.shares || 0}</span>
          </div>
        </div>
        
        {document?.aiGenerated && (
          <div className="flex items-center space-x-1">
            <Icon name="Brain" size={16} className="text-accent" />
            <span className="text-accent font-medium">AI Enhanced</span>
          </div>
        )}
      </div>
      {/* Action Buttons */}
      <div className="flex items-center space-x-2 pt-4 border-t border-border">
        <Button
          variant="outline"
          size="sm"
          onClick={handleAISummarize}
          loading={isLoadingSummary}
          disabled={isLoadingSummary || isLoadingTags}
          iconName="Brain"
          iconPosition="left"
          className="flex-1"
        >
          {document?.summary ? 'Re-summarize' : 'AI Summarize'}
        </Button>
        
        <Button
          variant="outline"
          size="sm"
          onClick={handleAITagGenerate}
          loading={isLoadingTags}
          disabled={isLoadingSummary || isLoadingTags}
          iconName="Tag"
          iconPosition="left"
          className="flex-1"
        >
          {document?.tags?.length > 0 ? 'Re-tag' : 'AI Tag'}
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          iconName="ExternalLink"
          asChild
        >
          <Link to={`/document/${document?.id}`}>View</Link>
        </Button>
      </div>
    </div>
  );
};

export default DocumentCard;