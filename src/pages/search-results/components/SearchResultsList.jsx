import React from 'react';
import SearchResultCard from './SearchResultCard';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SearchResultsList = ({ 
  results = [], 
  isLoading = false, 
  searchQuery = '',
  isSemanticSearch = false,
  onLoadMore,
  hasMore = false,
  onViewDocument,
  onAIAnalyze,
  emptyStateMessage = "No results found"
}) => {
  // Loading skeleton
  const LoadingSkeleton = () => (
    <div className="space-y-6">
      {[...Array(5)]?.map((_, index) => (
        <div key={index} className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="h-6 bg-muted rounded skeleton mb-2" />
              <div className="flex items-center space-x-3">
                <div className="h-4 bg-muted rounded skeleton w-24" />
                <div className="h-4 bg-muted rounded skeleton w-20" />
                <div className="h-4 bg-muted rounded skeleton w-16" />
              </div>
            </div>
            <div className="flex space-x-2">
              <div className="h-8 bg-muted rounded skeleton w-16" />
              <div className="h-8 bg-muted rounded skeleton w-20" />
            </div>
          </div>
          
          <div className="space-y-2 mb-4">
            <div className="h-4 bg-muted rounded skeleton" />
            <div className="h-4 bg-muted rounded skeleton w-4/5" />
            <div className="h-4 bg-muted rounded skeleton w-3/5" />
          </div>
          
          <div className="flex flex-wrap gap-2 mb-4">
            {[...Array(3)]?.map((_, i) => (
              <div key={i} className="h-6 bg-muted rounded skeleton w-16" />
            ))}
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex space-x-4">
              <div className="h-4 bg-muted rounded skeleton w-12" />
              <div className="h-4 bg-muted rounded skeleton w-16" />
              <div className="h-4 bg-muted rounded skeleton w-20" />
            </div>
            <div className="flex space-x-2">
              <div className="h-8 bg-muted rounded skeleton w-8" />
              <div className="h-8 bg-muted rounded skeleton w-8" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  // Empty state
  const EmptyState = () => (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
        <Icon name="Search" size={32} className="text-muted-foreground" />
      </div>
      
      <h3 className="text-xl font-semibold text-card-foreground mb-2">
        {emptyStateMessage}
      </h3>
      
      <p className="text-text-secondary mb-6 max-w-md">
        {searchQuery ? (
          <>
            We couldn't find any documents matching "<strong>{searchQuery}</strong>". 
            Try adjusting your search terms or filters.
          </>
        ) : (
          "Enter a search query to find relevant documents in your knowledge base."
        )}
      </p>

      <div className="space-y-3">
        <div className="text-sm text-text-secondary">
          <strong>Search tips:</strong>
        </div>
        <ul className="text-sm text-text-secondary space-y-1 text-left">
          <li>• Use specific keywords related to your topic</li>
          <li>• Try different variations of your search terms</li>
          <li>• Use semantic search for conceptual queries</li>
          <li>• Check your filters - they might be too restrictive</li>
        </ul>
      </div>

      {searchQuery && (
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={() => window.location?.reload()}
          >
            Clear Search
          </Button>
          
          <Button
            variant="default"
            iconName="Plus"
            iconPosition="left"
            onClick={() => window.location.href = '/add-edit-document'}
          >
            Add New Document
          </Button>
        </div>
      )}
    </div>
  );

  // No results with suggestions
  const NoResultsWithSuggestions = () => (
    <div className="bg-card border border-border rounded-lg p-8 text-center">
      <Icon name="SearchX" size={48} className="text-muted-foreground mx-auto mb-4" />
      
      <h3 className="text-lg font-semibold text-card-foreground mb-2">
        No results found for "{searchQuery}"
      </h3>
      
      <p className="text-text-secondary mb-6">
        Try adjusting your search or explore these suggestions:
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="text-left">
          <h4 className="font-medium text-card-foreground mb-2">Search suggestions:</h4>
          <ul className="text-sm text-text-secondary space-y-1">
            <li>• Check spelling and try different keywords</li>
            <li>• Use broader search terms</li>
            <li>• Remove some filters</li>
            <li>• Try semantic search for conceptual queries</li>
          </ul>
        </div>
        
        <div className="text-left">
          <h4 className="font-medium text-card-foreground mb-2">Popular searches:</h4>
          <div className="flex flex-wrap gap-2">
            {['project planning', 'team guidelines', 'API documentation', 'meeting notes']?.map((term) => (
              <button
                key={term}
                onClick={() => {/* Handle popular search */}}
                className="px-3 py-1 bg-muted text-muted-foreground text-xs rounded-full hover:bg-muted/80 transition-colors"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Button
        variant="default"
        iconName="Plus"
        iconPosition="left"
        onClick={() => window.location.href = '/add-edit-document'}
      >
        Create New Document
      </Button>
    </div>
  );

  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (!results || results?.length === 0) {
    return searchQuery ? <NoResultsWithSuggestions /> : <EmptyState />;
  }

  return (
    <div className="space-y-6">
      {/* Results List */}
      <div className="space-y-4">
        {results?.map((document, index) => (
          <div
            key={document?.id}
            className="animate-fade-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <SearchResultCard
              document={document}
              searchQuery={searchQuery}
              isSemanticSearch={isSemanticSearch}
              relevanceScore={document?.relevanceScore}
              onViewDocument={onViewDocument}
              onAIAnalyze={onAIAnalyze}
            />
          </div>
        ))}
      </div>
      {/* Load More */}
      {hasMore && (
        <div className="flex justify-center pt-6">
          <Button
            variant="outline"
            onClick={onLoadMore}
            disabled={isLoading}
            iconName="ChevronDown"
            iconPosition="right"
          >
            {isLoading ? 'Loading...' : 'Load More Results'}
          </Button>
        </div>
      )}
      {/* Results Footer */}
      <div className="text-center text-sm text-text-secondary pt-6 border-t border-border">
        Showing {results?.length} of {results?.length} results
        {isSemanticSearch && (
          <span className="ml-2">
            • Powered by AI semantic understanding
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchResultsList;