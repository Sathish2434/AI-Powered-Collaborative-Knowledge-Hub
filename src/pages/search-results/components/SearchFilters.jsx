import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const SearchFilters = ({ 
  filters, 
  onFiltersChange, 
  isSemanticSearch, 
  onSearchModeToggle,
  sortBy,
  onSortChange,
  availableTags = [],
  availableAuthors = [],
  resultCount = 0
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const dateRangeOptions = [
    { value: '', label: 'Any time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This week' },
    { value: 'month', label: 'This month' },
    { value: 'quarter', label: 'This quarter' },
    { value: 'year', label: 'This year' }
  ];

  const sortOptions = [
    { value: 'relevance', label: 'Relevance' },
    { value: 'date_desc', label: 'Newest first' },
    { value: 'date_asc', label: 'Oldest first' },
    { value: 'title', label: 'Title A-Z' },
    { value: 'author', label: 'Author A-Z' },
    { value: 'views', label: 'Most viewed' }
  ];

  const documentTypeOptions = [
    { value: '', label: 'All types' },
    { value: 'document', label: 'Documents' },
    { value: 'presentation', label: 'Presentations' },
    { value: 'spreadsheet', label: 'Spreadsheets' },
    { value: 'pdf', label: 'PDFs' },
    { value: 'image', label: 'Images' }
  ];

  const authorOptions = [
    { value: '', label: 'Any author' },
    ...availableAuthors?.map(author => ({
      value: author,
      label: author
    }))
  ];

  const tagOptions = availableTags?.map(tag => ({
    value: tag,
    label: tag
  }));

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      dateRange: '',
      documentType: '',
      author: '',
      tags: [],
      hasAISummary: false,
      minViews: ''
    });
  };

  const activeFilterCount = Object.values(filters)?.filter(value => 
    Array.isArray(value) ? value?.length > 0 : Boolean(value)
  )?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      {/* Search Mode Toggle & Sort */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-4">
          {/* Search Mode Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSearchModeToggle(false)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 micro-interaction ${
                !isSemanticSearch 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name="Search" size={16} />
              <span>Text Search</span>
            </button>
            
            <button
              onClick={() => onSearchModeToggle(true)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 micro-interaction ${
                isSemanticSearch 
                  ? 'bg-accent text-accent-foreground' 
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <Icon name="Brain" size={16} />
              <span>Semantic Search</span>
              {isSemanticSearch && (
                <div className="w-2 h-2 bg-accent-foreground rounded-full animate-pulse" />
              )}
            </button>
          </div>

          {/* Result Count */}
          <div className="text-sm text-text-secondary">
            {resultCount?.toLocaleString()} results found
          </div>
        </div>

        {/* Sort & Filter Toggle */}
        <div className="flex items-center space-x-3">
          <Select
            options={sortOptions}
            value={sortBy}
            onChange={onSortChange}
            placeholder="Sort by"
            className="w-40"
          />
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </Button>
        </div>
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="space-y-4 pt-4 border-t border-border animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Date Range */}
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              placeholder="Select date range"
            />

            {/* Document Type */}
            <Select
              label="Document Type"
              options={documentTypeOptions}
              value={filters?.documentType}
              onChange={(value) => handleFilterChange('documentType', value)}
              placeholder="Select document type"
            />

            {/* Author */}
            <Select
              label="Author"
              options={authorOptions}
              value={filters?.author}
              onChange={(value) => handleFilterChange('author', value)}
              placeholder="Select author"
              searchable={authorOptions?.length > 5}
            />

            {/* Tags */}
            <Select
              label="Tags"
              options={tagOptions}
              value={filters?.tags}
              onChange={(value) => handleFilterChange('tags', value)}
              placeholder="Select tags"
              multiple
              searchable={tagOptions?.length > 10}
              clearable
            />
          </div>

          {/* Additional Filters */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Checkbox
              label="Has AI Summary"
              checked={filters?.hasAISummary}
              onChange={(e) => handleFilterChange('hasAISummary', e?.target?.checked)}
            />

            <div className="flex items-center space-x-2">
              <label className="text-sm font-medium text-card-foreground">
                Min Views:
              </label>
              <input
                type="number"
                value={filters?.minViews}
                onChange={(e) => handleFilterChange('minViews', e?.target?.value)}
                placeholder="0"
                className="w-20 px-2 py-1 bg-input border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                min="0"
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="text-sm text-text-secondary">
              {activeFilterCount > 0 ? (
                `${activeFilterCount} filter${activeFilterCount > 1 ? 's' : ''} applied`
              ) : (
                'No filters applied'
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                disabled={activeFilterCount === 0}
                iconName="X"
                iconPosition="left"
              >
                Clear All
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsExpanded(false)}
                iconName="ChevronUp"
                iconPosition="left"
              >
                Collapse
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Search Mode Info */}
      {isSemanticSearch && (
        <div className="mt-4 p-3 bg-accent/5 border border-accent/20 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Info" size={16} className="text-accent mt-0.5" />
            <div>
              <p className="text-sm font-medium text-accent">Semantic Search Active</p>
              <p className="text-xs text-text-secondary mt-1">
                Results are ranked by contextual relevance and meaning, not just keyword matches.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchFilters;