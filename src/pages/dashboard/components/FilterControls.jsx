import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

import Select from '../../../components/ui/Select';
import SearchInterface from '../../../components/ui/SearchInterface';

const FilterControls = ({ 
  onSearch, 
  onFilterChange, 
  onSortChange,
  activeFilters = {},
  availableTags = [],
  className = ""
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [sortBy, setSortBy] = useState('updated');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const sortOptions = [
    { value: 'updated', label: 'Recently Updated' },
    { value: 'created', label: 'Recently Created' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'author', label: 'Author A-Z' },
    { value: 'views', label: 'Most Viewed' },
    { value: 'relevance', label: 'Relevance' }
  ];

  const documentTypeOptions = [
    { value: '', label: 'All Types' },
    { value: 'document', label: 'Documents' },
    { value: 'presentation', label: 'Presentations' },
    { value: 'spreadsheet', label: 'Spreadsheets' },
    { value: 'pdf', label: 'PDFs' },
    { value: 'image', label: 'Images' }
  ];

  const authorOptions = [
    { value: '', label: 'All Authors' },
    { value: 'me', label: 'Created by me' },
    { value: 'team', label: 'Team members' },
    { value: 'external', label: 'External contributors' }
  ];

  const handleSearch = (searchData) => {
    setSearchQuery(searchData?.query);
    onSearch(searchData);
  };

  const handleTagToggle = (tag) => {
    const newSelectedTags = selectedTags?.includes(tag)
      ? selectedTags?.filter(t => t !== tag)
      : [...selectedTags, tag];
    
    setSelectedTags(newSelectedTags);
    onFilterChange({ ...activeFilters, tags: newSelectedTags });
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    onSortChange(value);
  };

  const clearAllFilters = () => {
    setSelectedTags([]);
    setSearchQuery('');
    onFilterChange({});
    onSearch({ query: '', filters: {} });
  };

  const getActiveFilterCount = () => {
    let count = 0;
    if (selectedTags?.length > 0) count++;
    if (activeFilters?.documentType) count++;
    if (activeFilters?.author) count++;
    if (activeFilters?.dateRange) count++;
    return count;
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Search Bar */}
      <div className="flex items-center space-x-4">
        <div className="flex-1">
          <SearchInterface
            onSearch={handleSearch}
            onFilterChange={onFilterChange}
            placeholder="Search documents, summaries, and content..."
            variant="compact"
            showFilters={false}
            showAIToggle={true}
          />
        </div>
        
        <Select
          options={sortOptions}
          value={sortBy}
          onChange={handleSortChange}
          placeholder="Sort by"
          className="w-48"
        />
      </div>
      {/* Tag Filters */}
      {availableTags?.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Filter by Tags</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              iconName={showAdvancedFilters ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
            >
              Advanced Filters
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {availableTags?.slice(0, showAdvancedFilters ? availableTags?.length : 12)?.map((tag) => (
              <button
                key={tag}
                onClick={() => handleTagToggle(tag)}
                className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 micro-interaction ${
                  selectedTags?.includes(tag)
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
                }`}
              >
                <Icon 
                  name={selectedTags?.includes(tag) ? "Check" : "Tag"} 
                  size={14} 
                  className="mr-1.5" 
                />
                {tag}
              </button>
            ))}
            
            {!showAdvancedFilters && availableTags?.length > 12 && (
              <button
                onClick={() => setShowAdvancedFilters(true)}
                className="inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground transition-all duration-200"
              >
                <Icon name="Plus" size={14} className="mr-1.5" />
                +{availableTags?.length - 12} more
              </button>
            )}
          </div>
        </div>
      )}
      {/* Advanced Filters */}
      {showAdvancedFilters && (
        <div className="bg-muted/50 rounded-lg p-4 space-y-4 animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Document Type"
              options={documentTypeOptions}
              value={activeFilters?.documentType || ''}
              onChange={(value) => onFilterChange({ ...activeFilters, documentType: value })}
              placeholder="Select document type"
            />
            
            <Select
              label="Author"
              options={authorOptions}
              value={activeFilters?.author || ''}
              onChange={(value) => onFilterChange({ ...activeFilters, author: value })}
              placeholder="Select author"
            />
          </div>
        </div>
      )}
      {/* Active Filters Summary */}
      {(selectedTags?.length > 0 || getActiveFilterCount() > 0) && (
        <div className="flex items-center justify-between p-3 bg-accent/10 rounded-lg border border-accent/20">
          <div className="flex items-center space-x-2">
            <Icon name="Filter" size={16} className="text-accent" />
            <span className="text-sm font-medium text-accent">
              {getActiveFilterCount()} filter{getActiveFilterCount() !== 1 ? 's' : ''} active
            </span>
            {selectedTags?.length > 0 && (
              <span className="text-sm text-text-secondary">
                • {selectedTags?.length} tag{selectedTags?.length !== 1 ? 's' : ''} selected
              </span>
            )}
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconPosition="left"
          >
            Clear All
          </Button>
        </div>
      )}
    </div>
  );
};

export default FilterControls;