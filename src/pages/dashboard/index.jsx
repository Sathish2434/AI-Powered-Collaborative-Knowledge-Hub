import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ActivityFeedSidebar from '../../components/ui/ActivityFeedSidebar';
import DocumentGrid from './components/DocumentGrid';
import FilterControls from './components/FilterControls';
import DashboardStats from './components/DashboardStats';
import QuickActions from './components/QuickActions';

import Button from '../../components/ui/Button';

const Dashboard = () => {
  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [sortBy, setSortBy] = useState('updated');
  const [showActivityFeed, setShowActivityFeed] = useState(false);
  const [stats, setStats] = useState({});
  const [availableTags, setAvailableTags] = useState([]);

  // Mock documents data
  useEffect(() => {
    const mockDocuments = [
      {
        id: 'doc-1',
        title: 'Q4 Marketing Strategy & Campaign Planning',
        summary: `Comprehensive marketing strategy for Q4 focusing on digital transformation initiatives, customer acquisition through social media channels, and brand positioning in competitive markets. Includes budget allocation, timeline, and success metrics.`,
        content: `# Q4 Marketing Strategy\n\nThis document outlines our comprehensive approach to Q4 marketing...`,
        tags: ['Marketing', 'Strategy', 'Q4', 'Digital', 'Campaign'],
        author: 'Sarah Chen',
        authorId: 'user-1',
        type: 'document',
        createdAt: new Date('2024-09-15T10:30:00'),
        updatedAt: new Date('2024-09-17T14:45:00'),
        views: 156,
        comments: 8,
        shares: 12,
        isNew: true,
        aiGenerated: true
      },
      {
        id: 'doc-2',
        title: 'Product Requirements Document - Mobile App v2.0',
        summary: `Detailed product requirements for the next version of our mobile application, including user experience improvements, new features, technical specifications, and integration requirements with existing systems.`,
        content: `# Mobile App v2.0 PRD\n\nProduct vision and requirements...`,
        tags: ['Product', 'Mobile', 'Requirements', 'Development', 'UX'],
        author: 'Mike Johnson',
        authorId: 'user-2',
        type: 'document',
        createdAt: new Date('2024-09-14T09:15:00'),
        updatedAt: new Date('2024-09-17T11:20:00'),
        views: 89,
        comments: 15,
        shares: 6,
        aiGenerated: true
      },
      {
        id: 'doc-3',
        title: 'Team Onboarding Guide & Best Practices',
        summary: `Complete onboarding guide for new team members covering company culture, development workflows, tools and technologies, coding standards, and project management processes.`,
        content: `# Team Onboarding Guide\n\nWelcome to our team! This guide will help you get started...`,
        tags: ['Onboarding', 'Team', 'Process', 'Culture', 'Guidelines'],
        author: 'Lisa Wang',
        authorId: 'user-3',
        type: 'document',
        createdAt: new Date('2024-09-13T16:45:00'),
        updatedAt: new Date('2024-09-16T13:30:00'),
        views: 234,
        comments: 22,
        shares: 18,
        aiGenerated: false
      },
      {
        id: 'doc-4',
        title: 'API Documentation & Integration Guide',
        summary: `Technical documentation for our REST API including endpoint specifications, authentication methods, request/response formats, error handling, and integration examples for third-party developers.`,
        content: `# API Documentation\n\nThis document provides comprehensive API documentation...`,
        tags: ['API', 'Documentation', 'Technical', 'Integration', 'Development'],
        author: 'David Kim',
        authorId: 'user-4',
        type: 'document',
        createdAt: new Date('2024-09-12T14:20:00'),
        updatedAt: new Date('2024-09-15T16:10:00'),
        views: 178,
        comments: 11,
        shares: 9,
        aiGenerated: true
      },
      {
        id: 'doc-5',
        title: 'Security Guidelines & Compliance Framework',
        summary: `Security best practices and compliance framework covering data protection, access controls, encryption standards, incident response procedures, and regulatory compliance requirements.`,
        content: `# Security Guidelines\n\nSecurity is paramount in our organization...`,
        tags: ['Security', 'Compliance', 'Guidelines', 'Data Protection', 'Framework'],
        author: 'Emily Rodriguez',
        authorId: 'user-5',
        type: 'document',
        createdAt: new Date('2024-09-11T11:30:00'),
        updatedAt: new Date('2024-09-14T09:45:00'),
        views: 145,
        comments: 7,
        shares: 14,
        aiGenerated: false
      },
      {
        id: 'doc-6',
        title: 'Customer Success Metrics & KPI Dashboard',
        summary: `Customer success metrics and key performance indicators dashboard design, including customer satisfaction scores, retention rates, support ticket analysis, and revenue impact measurements.`,
        content: `# Customer Success Metrics\n\nTracking customer success through meaningful metrics...`,
        tags: ['Customer Success', 'Metrics', 'KPI', 'Dashboard', 'Analytics'],
        author: 'Alex Thompson',
        authorId: 'user-6',
        type: 'presentation',
        createdAt: new Date('2024-09-10T15:15:00'),
        updatedAt: new Date('2024-09-13T12:20:00'),
        views: 98,
        comments: 5,
        shares: 8,
        aiGenerated: true
      }
    ];

    // Simulate API call delay
    setTimeout(() => {
      setDocuments(mockDocuments);
      setFilteredDocuments(mockDocuments);
      setIsLoading(false);
      
      // Extract unique tags
      const tags = [...new Set(mockDocuments.flatMap(doc => doc.tags))];
      setAvailableTags(tags);
      
      // Calculate stats
      const totalViews = mockDocuments?.reduce((sum, doc) => sum + doc?.views, 0);
      const aiEnhanced = mockDocuments?.filter(doc => doc?.aiGenerated)?.length;
      const recentDocs = mockDocuments?.filter(doc => {
        const daysDiff = (new Date() - doc?.updatedAt) / (1000 * 60 * 60 * 24);
        return daysDiff <= 7;
      })?.length;
      
      setStats({
        totalDocuments: mockDocuments?.length,
        recentDocuments: recentDocs,
        totalViews,
        aiEnhanced,
        teamMembers: 12,
        pendingReviews: 3
      });
    }, 1500);
  }, []);

  // Filter and search logic
  useEffect(() => {
    let filtered = [...documents];

    // Apply search query
    if (searchQuery?.trim()) {
      const query = searchQuery?.toLowerCase();
      filtered = filtered?.filter(doc =>
        doc?.title?.toLowerCase()?.includes(query) ||
        doc?.summary?.toLowerCase()?.includes(query) ||
        doc?.content?.toLowerCase()?.includes(query) ||
        doc?.tags?.some(tag => tag?.toLowerCase()?.includes(query)) ||
        doc?.author?.toLowerCase()?.includes(query)
      );
    }

    // Apply tag filters
    if (activeFilters?.tags && activeFilters?.tags?.length > 0) {
      filtered = filtered?.filter(doc =>
        activeFilters?.tags?.some(tag => doc?.tags?.includes(tag))
      );
    }

    // Apply document type filter
    if (activeFilters?.documentType) {
      filtered = filtered?.filter(doc => doc?.type === activeFilters?.documentType);
    }

    // Apply author filter
    if (activeFilters?.author) {
      if (activeFilters?.author === 'me') {
        // In real app, compare with current user ID
        filtered = filtered?.filter(doc => doc?.authorId === 'user-1');
      }
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      switch (sortBy) {
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'title':
          return a?.title?.localeCompare(b?.title);
        case 'author':
          return a?.author?.localeCompare(b?.author);
        case 'views':
          return b?.views - a?.views;
        case 'updated':
        default:
          return new Date(b.updatedAt) - new Date(a.updatedAt);
      }
    });

    setFilteredDocuments(filtered);
  }, [documents, searchQuery, activeFilters, sortBy]);

  // Document action handlers
  const handleSearch = (searchData) => {
    setSearchQuery(searchData?.query);
    if (searchData?.filters) {
      setActiveFilters(prev => ({ ...prev, ...searchData?.filters }));
    }
  };

  const handleFilterChange = (filters) => {
    setActiveFilters(filters);
  };

  const handleSortChange = (sort) => {
    setSortBy(sort);
  };

  const handleAISummarize = async (document) => {
    // Simulate AI summarization
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const updatedDocs = documents?.map(doc =>
      doc?.id === document?.id
        ? {
            ...doc,
            summary: `AI-generated summary: ${doc?.title} covers key aspects of ${doc?.tags?.join(', ')?.toLowerCase()} with comprehensive analysis and actionable insights for team implementation.`,
            aiGenerated: true
          }
        : doc
    );
    
    setDocuments(updatedDocs);
  };

  const handleAITagGenerate = async (document) => {
    // Simulate AI tag generation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const aiTags = ['AI-Generated', 'Analyzed', 'Enhanced'];
    const updatedDocs = documents?.map(doc =>
      doc?.id === document?.id
        ? {
            ...doc,
            tags: [...new Set([...doc.tags, ...aiTags])],
            aiGenerated: true
          }
        : doc
    );
    
    setDocuments(updatedDocs);
  };

  const handleEdit = (document) => {
    // Navigate to edit page
    window.location.href = `/add-edit-document?id=${document?.id}`;
  };

  const handleDelete = async (document) => {
    if (window.confirm(`Are you sure you want to delete "${document?.title}"?`)) {
      const updatedDocs = documents?.filter(doc => doc?.id !== document?.id);
      setDocuments(updatedDocs);
    }
  };

  const handleShare = (document) => {
    // Simulate sharing
    navigator.clipboard?.writeText(`${window.location?.origin}/document/${document?.id}`);
    alert('Document link copied to clipboard!');
  };

  const handleDuplicate = (document) => {
    const duplicatedDoc = {
      ...document,
      id: `${document?.id}-copy-${Date.now()}`,
      title: `${document?.title} (Copy)`,
      createdAt: new Date(),
      updatedAt: new Date(),
      views: 0,
      comments: 0,
      shares: 0,
      isNew: true
    };
    
    setDocuments(prev => [duplicatedDoc, ...prev]);
  };

  const handleExport = (document) => {
    // Simulate export
    const dataStr = JSON.stringify(document, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document?.createElement('a');
    link.href = url;
    link.download = `${document?.title?.replace(/[^a-z0-9]/gi, '_')?.toLowerCase()}.json`;
    link?.click();
  };

  const handleAIAnalyze = async (document) => {
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));
    alert(`AI Analysis complete for "${document?.title}". Check the insights panel for detailed analysis.`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Knowledge Dashboard</h1>
              <p className="text-text-secondary">
                Manage and discover team knowledge with AI-powered insights
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button
                variant="outline"
                iconName="Activity"
                onClick={() => setShowActivityFeed(!showActivityFeed)}
                className="hidden md:flex"
              >
                Activity Feed
              </Button>
              
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                asChild
              >
                <Link to="/add-edit-document">Add Document</Link>
              </Button>
            </div>
          </div>

          {/* Dashboard Stats */}
          <DashboardStats stats={stats} className="mb-8" />

          {/* Quick Actions */}
          <QuickActions className="mb-8" />

          {/* Filter Controls */}
          <FilterControls
            onSearch={handleSearch}
            onFilterChange={handleFilterChange}
            onSortChange={handleSortChange}
            activeFilters={activeFilters}
            availableTags={availableTags}
            className="mb-8"
          />

          {/* Document Grid */}
          <DocumentGrid
            documents={filteredDocuments}
            isLoading={isLoading}
            onAISummarize={handleAISummarize}
            onAITagGenerate={handleAITagGenerate}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onShare={handleShare}
            onDuplicate={handleDuplicate}
            onExport={handleExport}
            onAIAnalyze={handleAIAnalyze}
            searchQuery={searchQuery}
          />
        </div>
      </main>

      {/* Activity Feed Sidebar */}
      <ActivityFeedSidebar
        isCollapsed={!showActivityFeed}
        onToggle={() => setShowActivityFeed(!showActivityFeed)}
      />
    </div>
  );
};

export default Dashboard;