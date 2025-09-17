import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedSuggestions = ({ 
  suggestions = [], 
  searchQuery = '',
  onSuggestionClick,
  isLoading = false 
}) => {
  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <div className="w-5 h-5 bg-muted rounded skeleton" />
          <div className="h-5 bg-muted rounded skeleton w-32" />
        </div>
        <div className="space-y-3">
          {[...Array(3)]?.map((_, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-muted rounded skeleton" />
              <div className="h-4 bg-muted rounded skeleton flex-1" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!suggestions || suggestions?.length === 0) {
    return null;
  }

  const mockRelatedDocuments = [
    {
      id: 'rel-1',
      title: 'Advanced Search Techniques',
      relevance: 0.85,
      type: 'document'
    },
    {
      id: 'rel-2',
      title: 'Knowledge Management Best Practices',
      relevance: 0.78,
      type: 'guide'
    },
    {
      id: 'rel-3',
      title: 'Team Collaboration Guidelines',
      relevance: 0.72,
      type: 'policy'
    }
  ];

  const mockSearchSuggestions = [
    'project management tools',
    'team communication strategies',
    'document organization methods',
    'knowledge sharing workflows'
  ];

  return (
    <div className="space-y-6">
      {/* Related Documents */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="FileText" size={20} className="text-primary" />
          <h3 className="font-semibold text-card-foreground">Related Documents</h3>
        </div>
        
        <div className="space-y-3">
          {mockRelatedDocuments?.map((doc) => (
            <Link
              key={doc?.id}
              to={`/document/${doc?.id}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 micro-interaction group"
            >
              <div className="flex items-center space-x-3">
                <Icon 
                  name={doc?.type === 'guide' ? 'BookOpen' : doc?.type === 'policy' ? 'Shield' : 'FileText'} 
                  size={16} 
                  className="text-text-secondary group-hover:text-primary transition-colors" 
                />
                <div>
                  <p className="text-sm font-medium text-card-foreground group-hover:text-primary transition-colors">
                    {doc?.title}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${
                        doc?.relevance >= 0.8 ? 'bg-success' : 
                        doc?.relevance >= 0.6 ? 'bg-warning' : 'bg-secondary'
                      }`} />
                      <span className="text-xs text-text-secondary">
                        {Math.round(doc?.relevance * 100)}% match
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              <Icon name="ExternalLink" size={14} className="text-text-secondary group-hover:text-primary transition-colors" />
            </Link>
          ))}
        </div>
        
        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            iconName="ArrowRight"
            iconPosition="right"
          >
            View All Related Documents
          </Button>
        </div>
      </div>
      {/* Search Suggestions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Lightbulb" size={20} className="text-warning" />
          <h3 className="font-semibold text-card-foreground">Search Suggestions</h3>
        </div>
        
        <p className="text-sm text-text-secondary mb-4">
          Try these popular searches to discover more content:
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {mockSearchSuggestions?.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick?.(suggestion)}
              className="inline-flex items-center space-x-1 px-3 py-2 bg-muted text-muted-foreground text-sm rounded-lg hover:bg-muted/80 hover:text-card-foreground transition-all duration-200 micro-interaction"
            >
              <Icon name="Search" size={12} />
              <span>{suggestion}</span>
            </button>
          ))}
        </div>
        
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">
              Based on popular searches and your activity
            </span>
            
            <Button
              variant="ghost"
              size="sm"
              iconName="RefreshCw"
              iconPosition="left"
              onClick={() => {/* Refresh suggestions */}}
            >
              Refresh
            </Button>
          </div>
        </div>
      </div>
      {/* AI Insights */}
      <div className="bg-gradient-to-r from-accent/5 to-primary/5 border border-accent/20 rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Icon name="Brain" size={20} className="text-accent" />
          <h3 className="font-semibold text-card-foreground">AI Insights</h3>
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
        </div>
        
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <Icon name="TrendingUp" size={16} className="text-success mt-0.5" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Trending Topics</p>
              <p className="text-xs text-text-secondary">
                "Project management" searches increased 45% this week
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Icon name="Users" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Team Activity</p>
              <p className="text-xs text-text-secondary">
                Your team frequently searches for collaboration tools
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3">
            <Icon name="Clock" size={16} className="text-warning mt-0.5" />
            <div>
              <p className="text-sm font-medium text-card-foreground">Recent Updates</p>
              <p className="text-xs text-text-secondary">
                3 new documents match your search interests
              </p>
            </div>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-accent/20">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            iconName="Sparkles"
            iconPosition="left"
          >
            Get Personalized Recommendations
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RelatedSuggestions;