import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const TagManager = ({ 
  tags = [], 
  onTagsChange, 
  onGenerateAITags,
  isGeneratingTags = false,
  error = null 
}) => {
  const [newTag, setNewTag] = useState('');
  const [isAddingTag, setIsAddingTag] = useState(false);

  const handleAddTag = () => {
    const trimmedTag = newTag?.trim()?.toLowerCase();
    if (!trimmedTag) return;
    
    if (tags?.includes(trimmedTag)) {
      setNewTag('');
      return;
    }

    const updatedTags = [...tags, trimmedTag];
    onTagsChange(updatedTags);
    setNewTag('');
    setIsAddingTag(false);
  };

  const handleRemoveTag = (tagToRemove) => {
    const updatedTags = tags?.filter(tag => tag !== tagToRemove);
    onTagsChange(updatedTags);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      handleAddTag();
    } else if (e?.key === 'Escape') {
      setNewTag('');
      setIsAddingTag(false);
    }
  };

  const suggestedTags = [
    'documentation', 'guide', 'tutorial', 'reference', 'api',
    'best-practices', 'troubleshooting', 'faq', 'process', 'policy'
  ];

  const availableSuggestions = suggestedTags?.filter(tag => !tags?.includes(tag));

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-medium text-foreground">Tags</h3>
          <p className="text-xs text-text-secondary mt-1">
            Add tags to help categorize and find your document
          </p>
        </div>
        
        <Button
          variant="outline"
          size="sm"
          onClick={onGenerateAITags}
          loading={isGeneratingTags}
          iconName="Brain"
          iconPosition="left"
          disabled={isGeneratingTags}
        >
          {isGeneratingTags ? 'Generating...' : 'AI Tags'}
        </Button>
      </div>
      {/* Current Tags */}
      {tags?.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags?.map((tag, index) => (
            <div
              key={index}
              className="flex items-center space-x-1 bg-primary/10 text-primary px-3 py-1.5 rounded-full text-sm font-medium animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Icon name="Tag" size={12} />
              <span>{tag}</span>
              <button
                onClick={() => handleRemoveTag(tag)}
                className="ml-1 hover:bg-primary/20 rounded-full p-0.5 transition-colors duration-200 micro-interaction"
                disabled={isGeneratingTags}
              >
                <Icon name="X" size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
      {/* Add New Tag */}
      <div className="space-y-3">
        {isAddingTag ? (
          <div className="flex items-center space-x-2">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Enter tag name..."
                value={newTag}
                onChange={(e) => setNewTag(e?.target?.value)}
                onKeyDown={handleKeyPress}
                className="text-sm"
                autoFocus
              />
            </div>
            
            <Button
              variant="default"
              size="sm"
              onClick={handleAddTag}
              disabled={!newTag?.trim()}
              iconName="Plus"
            >
              Add
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsAddingTag(false);
                setNewTag('');
              }}
              iconName="X"
            />
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsAddingTag(true)}
            iconName="Plus"
            iconPosition="left"
            disabled={isGeneratingTags}
          >
            Add Tag
          </Button>
        )}

        {error && (
          <p className="text-sm text-error">{error}</p>
        )}
      </div>
      {/* Suggested Tags */}
      {availableSuggestions?.length > 0 && !isGeneratingTags && (
        <div className="space-y-2">
          <h4 className="text-xs font-medium text-text-secondary">Suggested Tags</h4>
          <div className="flex flex-wrap gap-2">
            {availableSuggestions?.slice(0, 6)?.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  const updatedTags = [...tags, tag];
                  onTagsChange(updatedTags);
                }}
                className="flex items-center space-x-1 bg-muted hover:bg-muted/80 text-text-secondary hover:text-text-primary px-2 py-1 rounded-md text-xs font-medium transition-all duration-200 micro-interaction"
              >
                <Icon name="Plus" size={10} />
                <span>{tag}</span>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* AI Generation Loading */}
      {isGeneratingTags && (
        <div className="flex items-center space-x-2 text-sm text-text-secondary">
          <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <span>AI is analyzing your content to suggest relevant tags...</span>
        </div>
      )}
    </div>
  );
};

export default TagManager;