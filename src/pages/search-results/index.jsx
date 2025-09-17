import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import SearchInterface from '../../components/ui/SearchInterface';
import SearchFilters from './components/SearchFilters';
import SearchResultsList from './components/SearchResultsList';
import RelatedSuggestions from './components/RelatedSuggestions';
import ActivityFeedSidebar from '../../components/ui/ActivityFeedSidebar';

import Button from '../../components/ui/Button';

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  
  // Search state
  const [searchQuery, setSearchQuery] = useState(searchParams?.get('q') || '');
  const [isSemanticSearch, setIsSemanticSearch] = useState(searchParams?.get('semantic') === 'true');
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  
  // Filter state
  const [filters, setFilters] = useState({
    dateRange: searchParams?.get('dateRange') || '',
    documentType: searchParams?.get('type') || '',
    author: searchParams?.get('author') || '',
    tags: searchParams?.get('tags')?.split(',')?.filter(Boolean) || [],
    hasAISummary: searchParams?.get('aiSummary') === 'true',
    minViews: searchParams?.get('minViews') || ''
  });
  
  const [sortBy, setSortBy] = useState(searchParams?.get('sort') || 'relevance');
  const [showActivityFeed, setShowActivityFeed] = useState(false);
  const [resultCount, setResultCount] = useState(0);

  // Mock data for available filters
  const availableTags = [
    'project-management', 'documentation', 'guidelines', 'api', 'tutorial',
    'meeting-notes', 'strategy', 'design', 'development', 'marketing',
    'sales', 'hr', 'finance', 'legal', 'security'
  ];

  const availableAuthors = [
    'Sarah Chen', 'Mike Johnson', 'Lisa Wang', 'David Kim', 'Emma Rodriguez',
    'Alex Thompson', 'Maria Garcia', 'James Wilson', 'Anna Lee', 'Tom Brown'
  ];

  // Mock search results
  const mockResults = [
    {
      id: 'doc-1',
      title: 'Advanced Project Management Strategies for Remote Teams',
      content: `This comprehensive guide covers essential project management methodologies specifically designed for distributed teams. It includes frameworks for communication, task delegation, progress tracking, and team coordination across different time zones. The document explores tools like Kanban boards, sprint planning, and agile methodologies adapted for remote work environments.`,
      summary: 'A comprehensive guide to managing projects effectively in remote team environments with proven methodologies and tools.',
      aiSummary: 'This document provides actionable strategies for remote project management, focusing on communication frameworks, agile methodologies, and cross-timezone coordination techniques.',
      author: 'Sarah Chen',
      tags: ['project-management', 'remote-work', 'agile', 'team-coordination'],
      createdAt: '2024-09-15T10:30:00Z',
      updatedAt: '2024-09-16T14:20:00Z',
      views: 245,
      comments: 12,
      relevanceScore: 0.92,
      semanticContext: 'Highly relevant for project management queries due to comprehensive coverage of remote team strategies and practical implementation guidelines.'
    },
    {
      id: 'doc-2',
      title: 'API Documentation Best Practices and Standards',
      content: `Complete reference for creating clear, comprehensive API documentation that developers love to use. Covers documentation structure, code examples, authentication guides, error handling, and interactive documentation tools. Includes templates and checklists for maintaining consistent documentation quality.`,
      summary: 'Essential guidelines for creating developer-friendly API documentation with practical templates and examples.',
      aiSummary: 'Comprehensive resource for API documentation covering structure, examples, authentication, and maintenance best practices.',
      author: 'Mike Johnson',
      tags: ['api', 'documentation', 'development', 'guidelines'],
      createdAt: '2024-09-14T09:15:00Z',
      updatedAt: '2024-09-15T16:45:00Z',
      views: 189,
      comments: 8,
      relevanceScore: 0.87,
      semanticContext: 'Strong match for documentation and API-related searches with detailed technical guidance and practical examples.'
    },
    {
      id: 'doc-3',
      title: 'Team Collaboration Guidelines and Communication Protocols',
      content: `Establish effective communication channels and collaboration workflows for your team. This document outlines meeting structures, decision-making processes, conflict resolution strategies, and tools for maintaining team cohesion. Includes templates for team agreements and communication standards.`,
      summary: 'Framework for establishing effective team communication and collaboration processes.',
      aiSummary: 'Practical guide for improving team dynamics through structured communication protocols and collaboration frameworks.',
      author: 'Lisa Wang',
      tags: ['team-collaboration', 'communication', 'guidelines', 'workflow'],
      createdAt: '2024-09-13T11:20:00Z',
      updatedAt: '2024-09-14T13:30:00Z',
      views: 156,
      comments: 15,
      relevanceScore: 0.84,
      semanticContext: 'Relevant for team management and communication improvement queries with actionable protocols and templates.'
    },
    {
      id: 'doc-4',
      title: 'Security Guidelines for Web Applications',
      content: `Comprehensive security checklist and implementation guide for web applications. Covers authentication, authorization, data encryption, secure coding practices, vulnerability assessment, and incident response procedures. Includes code examples and security testing methodologies.`,
      summary: 'Complete security implementation guide for web applications with practical examples and checklists.',
      aiSummary: 'Essential security resource covering authentication, encryption, secure coding, and vulnerability management for web applications.',
      author: 'David Kim',
      tags: ['security', 'web-development', 'guidelines', 'best-practices'],
      createdAt: '2024-09-12T14:45:00Z',
      updatedAt: '2024-09-13T10:15:00Z',
      views: 203,
      comments: 6,
      relevanceScore: 0.79,
      semanticContext: 'Highly relevant for security and web development queries with comprehensive coverage of security practices.'
    },
    {
      id: 'doc-5',
      title: 'Marketing Strategy Template and Campaign Planning',
      content: `Strategic marketing framework for planning and executing successful campaigns. Includes market analysis templates, customer persona development, channel selection criteria, budget allocation strategies, and performance measurement frameworks. Covers both digital and traditional marketing approaches.`,
      summary: 'Complete marketing strategy framework with templates for campaign planning and execution.',
      aiSummary: 'Comprehensive marketing resource providing strategic frameworks, templates, and measurement tools for campaign success.',
      author: 'Emma Rodriguez',
      tags: ['marketing', 'strategy', 'campaign-planning', 'templates'],
      createdAt: '2024-09-11T08:30:00Z',
      updatedAt: '2024-09-12T15:20:00Z',
      views: 178,
      comments: 9,
      relevanceScore: 0.76,
      semanticContext: 'Strong match for marketing and strategy queries with practical templates and comprehensive planning frameworks.'
    }
  ];

  // Update URL params when search changes
  useEffect(() => {
    const params = new URLSearchParams();
    
    if (searchQuery) params?.set('q', searchQuery);
    if (isSemanticSearch) params?.set('semantic', 'true');
    if (filters?.dateRange) params?.set('dateRange', filters?.dateRange);
    if (filters?.documentType) params?.set('type', filters?.documentType);
    if (filters?.author) params?.set('author', filters?.author);
    if (filters?.tags?.length > 0) params?.set('tags', filters?.tags?.join(','));
    if (filters?.hasAISummary) params?.set('aiSummary', 'true');
    if (filters?.minViews) params?.set('minViews', filters?.minViews);
    if (sortBy !== 'relevance') params?.set('sort', sortBy);
    
    setSearchParams(params);
  }, [searchQuery, isSemanticSearch, filters, sortBy, setSearchParams]);

  // Perform search
  const handleSearch = async ({ query, isAIMode, filters: searchFilters }) => {
    setIsLoading(true);
    setSearchQuery(query);
    setIsSemanticSearch(isAIMode);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Filter and sort mock results
      let filteredResults = mockResults?.filter(doc => {
        const matchesQuery = !query || 
          doc?.title?.toLowerCase()?.includes(query?.toLowerCase()) ||
          doc?.content?.toLowerCase()?.includes(query?.toLowerCase()) ||
          doc?.tags?.some(tag => tag?.toLowerCase()?.includes(query?.toLowerCase()));
        
        const matchesFilters = 
          (!searchFilters?.dateRange || true) && // Mock filter logic
          (!searchFilters?.documentType || true) &&
          (!searchFilters?.author || doc?.author === searchFilters?.author) &&
          (!searchFilters?.tags?.length || searchFilters?.tags?.some(tag => doc?.tags?.includes(tag))) &&
          (!searchFilters?.hasAISummary || doc?.aiSummary) &&
          (!searchFilters?.minViews || doc?.views >= parseInt(searchFilters?.minViews));
        
        return matchesQuery && matchesFilters;
      });

      // Sort results
      filteredResults = filteredResults?.sort((a, b) => {
        switch (sortBy) {
          case 'date_desc':
            return new Date(b.updatedAt) - new Date(a.updatedAt);
          case 'date_asc':
            return new Date(a.updatedAt) - new Date(b.updatedAt);
          case 'title':
            return a?.title?.localeCompare(b?.title);
          case 'author':
            return a?.author?.localeCompare(b?.author);
          case 'views':
            return b?.views - a?.views;
          default: // relevance
            return b?.relevanceScore - a?.relevanceScore;
        }
      });
      
      setResults(filteredResults);
      setResultCount(filteredResults?.length);
      setHasMore(false); // Mock pagination
      
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
      setResultCount(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial search if query exists
  useEffect(() => {
    if (searchQuery) {
      handleSearch({ 
        query: searchQuery, 
        isAIMode: isSemanticSearch, 
        filters 
      });
    }
  }, []);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    if (searchQuery) {
      handleSearch({ 
        query: searchQuery, 
        isAIMode: isSemanticSearch, 
        filters: newFilters 
      });
    }
  };

  const handleSortChange = (newSort) => {
    setSortBy(newSort);
    if (searchQuery) {
      handleSearch({ 
        query: searchQuery, 
        isAIMode: isSemanticSearch, 
        filters 
      });
    }
  };

  const handleSearchModeToggle = (semantic) => {
    setIsSemanticSearch(semantic);
    if (searchQuery) {
      handleSearch({ 
        query: searchQuery, 
        isAIMode: semantic, 
        filters 
      });
    }
  };

  const handleViewDocument = (document) => {
    navigate(`/document/${document?.id}`);
  };

  const handleAIAnalyze = (document) => {
    // Mock AI analysis
    console.log('AI analyzing document:', document?.id);
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    handleSearch({ 
      query: suggestion, 
      isAIMode: isSemanticSearch, 
      filters 
    });
  };

  const handleLoadMore = () => {
    // Mock load more functionality
    console.log('Loading more results...');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-6">
            {/* Main Content */}
            <div className="flex-1 min-w-0">
              {/* Page Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-2xl font-bold text-foreground">Search Results</h1>
                    {searchQuery && (
                      <p className="text-text-secondary mt-1">
                        Results for "<span className="font-medium text-foreground">{searchQuery}</span>"
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowActivityFeed(!showActivityFeed)}
                      iconName="Activity"
                      iconPosition="left"
                    >
                      Activity
                    </Button>
                    
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => navigate('/add-edit-document')}
                      iconName="Plus"
                      iconPosition="left"
                    >
                      Add Document
                    </Button>
                  </div>
                </div>

                {/* Search Interface */}
                <SearchInterface
                  onSearch={handleSearch}
                  onFilterChange={handleFiltersChange}
                  placeholder="Search knowledge base..."
                  variant="full"
                  initialQuery={searchQuery}
                  showFilters={false}
                  showAIToggle={true}
                />
              </div>

              {/* Search Filters */}
              <SearchFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                isSemanticSearch={isSemanticSearch}
                onSearchModeToggle={handleSearchModeToggle}
                sortBy={sortBy}
                onSortChange={handleSortChange}
                availableTags={availableTags}
                availableAuthors={availableAuthors}
                resultCount={resultCount}
              />

              {/* Search Results */}
              <SearchResultsList
                results={results}
                isLoading={isLoading}
                searchQuery={searchQuery}
                isSemanticSearch={isSemanticSearch}
                onLoadMore={handleLoadMore}
                hasMore={hasMore}
                onViewDocument={handleViewDocument}
                onAIAnalyze={handleAIAnalyze}
                emptyStateMessage={searchQuery ? "No results found" : "Enter a search query to get started"}
              />
            </div>

            {/* Sidebar */}
            <div className="hidden xl:block w-80 shrink-0">
              <div className="sticky top-20 space-y-6">
                <RelatedSuggestions
                  suggestions={[]}
                  searchQuery={searchQuery}
                  onSuggestionClick={handleSuggestionClick}
                  isLoading={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Feed Sidebar */}
      <ActivityFeedSidebar
        isCollapsed={!showActivityFeed}
        onToggle={() => setShowActivityFeed(!showActivityFeed)}
      />
    </div>
  );
};

export default SearchResults;