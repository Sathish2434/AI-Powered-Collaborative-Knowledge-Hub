import React from 'react';
import DocumentCard from './DocumentCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { Link } from 'react-router-dom';

const DocumentGrid = ({ 
  documents = [], 
  isLoading = false,
  onAISummarize,
  onAITagGenerate,
  onEdit,
  onDelete,
  onShare,
  onDuplicate,
  onExport,
  onAIAnalyze,
  searchQuery = '',
  className = ""
}) => {
  // Loading skeleton
  if (isLoading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
        {[...Array(9)]?.map((_, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-6 animate-pulse">
            <div className="flex items-start space-x-3 mb-4">
              <div className="w-10 h-10 bg-muted rounded-lg skeleton" />
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-muted rounded skeleton" />
                <div className="h-4 bg-muted rounded w-3/4 skeleton" />
              </div>
            </div>
            <div className="space-y-2 mb-4">
              <div className="h-4 bg-muted rounded skeleton" />
              <div className="h-4 bg-muted rounded w-5/6 skeleton" />
              <div className="h-4 bg-muted rounded w-4/6 skeleton" />
            </div>
            <div className="flex space-x-2 mb-4">
              <div className="h-6 bg-muted rounded-full w-16 skeleton" />
              <div className="h-6 bg-muted rounded-full w-20 skeleton" />
              <div className="h-6 bg-muted rounded-full w-14 skeleton" />
            </div>
            <div className="flex space-x-2 pt-4 border-t border-border">
              <div className="h-8 bg-muted rounded flex-1 skeleton" />
              <div className="h-8 bg-muted rounded flex-1 skeleton" />
              <div className="h-8 bg-muted rounded w-16 skeleton" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Empty state
  if (!documents || documents?.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-16 text-center ${className}`}>
        <div className="w-24 h-24 bg-muted/50 rounded-full flex items-center justify-center mb-6">
          <Icon name="FileText" size={48} className="text-muted-foreground" />
        </div>
        
        <h3 className="text-xl font-semibold text-foreground mb-2">
          {searchQuery ? 'No documents found' : 'No documents yet'}
        </h3>
        
        <p className="text-text-secondary mb-6 max-w-md">
          {searchQuery 
            ? `No documents match your search for "${searchQuery}". Try adjusting your search terms or filters.`
            : 'Get started by creating your first document. Share knowledge with your team and build your knowledge base.'
          }
        </p>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            asChild
          >
            <Link to="/add-edit-document">Create Document</Link>
          </Button>
          
          {searchQuery && (
            <Button
              variant="outline"
              iconName="Search"
              iconPosition="left"
              asChild
            >
              <Link to="/search-results">Advanced Search</Link>
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Results Summary */}
      {searchQuery && (
        <div className="flex items-center justify-between p-4 bg-accent/10 rounded-lg border border-accent/20">
          <div className="flex items-center space-x-2">
            <Icon name="Search" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">
              {documents?.length} result{documents?.length !== 1 ? 's' : ''} found for "{searchQuery}"
            </span>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            iconName="ExternalLink"
            iconPosition="right"
            asChild
          >
            <Link to="/search-results">View in Search</Link>
          </Button>
        </div>
      )}
      {/* Document Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {documents?.map((document, index) => (
          <DocumentCard
            key={document?.id}
            document={document}
            onAISummarize={onAISummarize}
            onAITagGenerate={onAITagGenerate}
            onEdit={onEdit}
            onDelete={onDelete}
            onShare={onShare}
            onDuplicate={onDuplicate}
            onExport={onExport}
            onAIAnalyze={onAIAnalyze}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          />
        ))}
      </div>
      {/* Load More */}
      {documents?.length > 0 && documents?.length % 9 === 0 && (
        <div className="flex justify-center pt-8">
          <Button
            variant="outline"
            iconName="ChevronDown"
            iconPosition="right"
          >
            Load More Documents
          </Button>
        </div>
      )}
    </div>
  );
};

export default DocumentGrid;