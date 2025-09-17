import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './Input';
import Select from './Select';

const SearchInterface = ({ 
  onSearch, 
  onFilterChange,
  placeholder = "Search knowledge base...",
  variant = 'full', // 'full' | 'compact'
  initialQuery = '',
  showFilters = true,
  showAIToggle = true
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [isAIMode, setIsAIMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: '',
    documentType: '',
    author: '',
    tags: []
  });
  
  const searchInputRef = useRef(null);
  const debounceRef = useRef(null);

  // Filter options
  const dateRangeOptions = [
    { value: '', label: 'Any time' },
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This week' },
    { value: 'month', label: 'This month' },
    { value: 'year', label: 'This year' }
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
    { value: 'me', label: 'Created by me' },
    { value: 'team', label: 'Team members' },
    { value: 'external', label: 'External contributors' }
  ];

  // Debounced search
  useEffect(() => {
    if (debounceRef?.current) {
      clearTimeout(debounceRef?.current);
    }

    debounceRef.current = setTimeout(() => {
      if (query?.trim() && onSearch) {
        handleSearch();
      }
    }, 300);

    return () => {
      if (debounceRef?.current) {
        clearTimeout(debounceRef?.current);
      }
    };
  }, [query, isAIMode]);

  const handleSearch = async () => {
    if (!query?.trim()) return;

    setIsLoading(true);
    try {
      await onSearch({
        query: query?.trim(),
        isAIMode,
        filters
      });
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (filterKey, value) => {
    const newFilters = { ...filters, [filterKey]: value };
    setFilters(newFilters);
    
    if (onFilterChange) {
      onFilterChange(newFilters);
    }
  };

  const clearFilters = () => {
    const clearedFilters = {
      dateRange: '',
      documentType: '',
      author: '',
      tags: []
    };
    setFilters(clearedFilters);
    if (onFilterChange) {
      onFilterChange(clearedFilters);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      e?.preventDefault();
      handleSearch();
    }
  };

  if (variant === 'compact') {
    return (
      <div className="flex items-center space-x-2">
        <div className="relative flex-1">
          <Icon 
            name="Search" 
            size={16} 
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" 
          />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            className="w-full pl-10 pr-4 py-2 bg-input border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
          {isLoading && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </div>
        {showAIToggle && (
          <Button
            variant={isAIMode ? "default" : "outline"}
            size="sm"
            onClick={() => setIsAIMode(!isAIMode)}
            iconName="Brain"
            className="shrink-0"
          >
            AI
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Search Input */}
      <div className="relative">
        <div className="flex items-center space-x-2">
          <div className="relative flex-1">
            <Icon 
              name="Search" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-text-secondary" 
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e?.target?.value)}
              onKeyPress={handleKeyPress}
              placeholder={placeholder}
              className="w-full pl-12 pr-12 py-3 bg-input border border-border rounded-lg text-base focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
            />
            {isLoading && (
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              </div>
            )}
          </div>
          
          <Button
            variant="default"
            onClick={handleSearch}
            disabled={!query?.trim() || isLoading}
            iconName="Search"
          >
            Search
          </Button>
        </div>

        {/* AI Mode Toggle */}
        {showAIToggle && (
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsAIMode(!isAIMode)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 micro-interaction ${
                  isAIMode 
                    ? 'bg-accent text-accent-foreground' 
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                <Icon name="Brain" size={16} />
                <span>AI-Powered Search</span>
                {isAIMode && (
                  <div className="w-2 h-2 bg-accent-foreground rounded-full animate-pulse" />
                )}
              </button>
              
              {isAIMode && (
                <span className="text-xs text-text-secondary">
                  Natural language queries supported
                </span>
              )}
            </div>

            {showFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAdvanced(!showAdvanced)}
                iconName={showAdvanced ? "ChevronUp" : "ChevronDown"}
                iconPosition="right"
              >
                Advanced Filters
              </Button>
            )}
          </div>
        )}
      </div>
      {/* Advanced Filters */}
      {showFilters && showAdvanced && (
        <div className="bg-muted/50 rounded-lg p-4 space-y-4 animate-slide-up">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              label="Date Range"
              options={dateRangeOptions}
              value={filters?.dateRange}
              onChange={(value) => handleFilterChange('dateRange', value)}
              placeholder="Select date range"
            />
            
            <Select
              label="Document Type"
              options={documentTypeOptions}
              value={filters?.documentType}
              onChange={(value) => handleFilterChange('documentType', value)}
              placeholder="Select document type"
            />
            
            <Select
              label="Author"
              options={authorOptions}
              value={filters?.author}
              onChange={(value) => handleFilterChange('author', value)}
              placeholder="Select author"
            />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-border">
            <span className="text-sm text-text-secondary">
              {Object.values(filters)?.filter(Boolean)?.length} filters applied
            </span>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              iconName="X"
              iconPosition="left"
            >
              Clear Filters
            </Button>
          </div>
        </div>
      )}
      {/* Search Suggestions */}
      {query?.length > 0 && !isLoading && (
        <div className="text-xs text-text-secondary">
          {isAIMode ? (
            <span>💡 Try: "Find documents about project planning from last month"</span>
          ) : (
            <span>💡 Use quotes for exact phrases, + for required terms</span>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchInterface;