import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/ui/Header';
import DocumentEditor from './components/DocumentEditor';
import TagManager from './components/TagManager';
import DocumentActions from './components/DocumentActions';
import VersionHistoryModal from './components/VersionHistoryModal';
import AutoSaveIndicator from './components/AutoSaveIndicator';
import Icon from '../../components/AppIcon';

const AddEditDocument = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const documentId = searchParams?.get('id');
  const isEditMode = Boolean(documentId);

  // Document state
  const [document, setDocument] = useState({
    title: '',
    content: '',
    tags: [],
    summary: '',
    author: 'Current User',
    createdAt: new Date(),
    updatedAt: new Date()
  });

  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [isGeneratingTags, setIsGeneratingTags] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [showVersionHistory, setShowVersionHistory] = useState(false);
  const [errors, setErrors] = useState({});

  // Load document if editing
  useEffect(() => {
    if (isEditMode && documentId) {
      loadDocument(documentId);
    }
  }, [documentId, isEditMode]);

  // Auto-save functionality
  useEffect(() => {
    if (!hasUnsavedChanges || !document?.title?.trim()) return;

    const autoSaveTimer = setTimeout(() => {
      handleAutoSave();
    }, 30000); // Auto-save after 30 seconds

    return () => clearTimeout(autoSaveTimer);
  }, [hasUnsavedChanges, document]);

  const loadDocument = async (id) => {
    setIsLoading(true);
    try {
      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockDocument = {
        id: id,
        title: 'API Integration Best Practices',
        content: `# API Integration Best Practices\n\nThis document outlines the essential practices for integrating with external APIs in our applications.\n\n## Authentication\n\nAlways use secure authentication methods:\n- API keys should be stored in environment variables\n- Implement proper token refresh mechanisms\n- Use HTTPS for all API communications\n\n## Error Handling\n\nImplement comprehensive error handling:\n- Handle network timeouts gracefully\n- Provide meaningful error messages to users\n- Log errors for debugging purposes\n\n## Rate Limiting\n\nRespect API rate limits:\n- Implement exponential backoff for retries\n- Cache responses when appropriate\n- Monitor API usage metrics\n\n## Testing\n\nThoroughly test API integrations:\n- Mock API responses for unit tests\n- Test error scenarios\n- Validate data transformations`,
        tags: ['api', 'best-practices', 'integration', 'security'],
        summary: 'A comprehensive guide covering authentication, error handling, rate limiting, and testing practices for API integrations.',
        author: 'Sarah Chen',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      };
      
      setDocument(mockDocument);
      setLastSaved(mockDocument?.updatedAt);
    } catch (error) {
      console.error('Failed to load document:', error);
      setErrors({ general: 'Failed to load document. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  const validateDocument = () => {
    const newErrors = {};
    
    if (!document?.title?.trim()) {
      newErrors.title = 'Title is required';
    }
    
    if (!document?.content?.trim()) {
      newErrors.content = 'Content is required';
    }
    
    if (document?.content?.trim()?.length < 50) {
      newErrors.content = 'Content must be at least 50 characters long';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSave = async () => {
    if (!validateDocument()) return;
    
    setIsSaving(true);
    try {
      // Mock API call - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const savedDocument = {
        ...document,
        id: documentId || `doc-${Date.now()}`,
        updatedAt: new Date()
      };
      
      setDocument(savedDocument);
      setLastSaved(new Date());
      setHasUnsavedChanges(false);
      
      // Navigate to dashboard after successful save
      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to save document:', error);
      setErrors({ general: 'Failed to save document. Please try again.' });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAutoSave = async () => {
    if (!validateDocument()) return;
    
    try {
      // Mock auto-save API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLastSaved(new Date());
      setHasUnsavedChanges(false);
    } catch (error) {
      console.error('Auto-save failed:', error);
    }
  };

  const handleGenerateSummary = async () => {
    if (!document?.content?.trim()) {
      setErrors({ content: 'Please add content before generating a summary' });
      return;
    }
    
    setIsGeneratingSummary(true);
    try {
      // Mock AI API call - replace with actual AI service
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      const aiSummary = `This document provides comprehensive guidance on ${document?.title?.toLowerCase() || 'the topic'}, covering key concepts, best practices, and implementation strategies. It includes detailed explanations and practical examples to help teams understand and apply the concepts effectively.`;
      
      setDocument(prev => ({
        ...prev,
        summary: aiSummary
      }));
      setHasUnsavedChanges(true);
    } catch (error) {
      console.error('Failed to generate summary:', error);
      setErrors({ general: 'Failed to generate AI summary. Please try again.' });
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const handleGenerateAITags = async () => {
    if (!document?.content?.trim()) {
      setErrors({ content: 'Please add content before generating tags' });
      return;
    }
    
    setIsGeneratingTags(true);
    try {
      // Mock AI API call - replace with actual AI service
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const aiTags = ['documentation', 'guide', 'best-practices', 'tutorial', 'reference'];
      const newTags = [...new Set([...document.tags, ...aiTags])];
      
      setDocument(prev => ({
        ...prev,
        tags: newTags
      }));
      setHasUnsavedChanges(true);
    } catch (error) {
      console.error('Failed to generate tags:', error);
      setErrors({ general: 'Failed to generate AI tags. Please try again.' });
    } finally {
      setIsGeneratingTags(false);
    }
  };

  const handleRestoreVersion = async (version) => {
    try {
      // Mock version restore - replace with actual API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, you would fetch the version content
      console.log('Restoring version:', version?.id);
      setHasUnsavedChanges(true);
    } catch (error) {
      console.error('Failed to restore version:', error);
    }
  };

  const handleTitleChange = useCallback((newTitle) => {
    setDocument(prev => ({ ...prev, title: newTitle }));
    setHasUnsavedChanges(true);
    if (errors?.title) {
      setErrors(prev => ({ ...prev, title: null }));
    }
  }, [errors?.title]);

  const handleContentChange = useCallback((newContent) => {
    setDocument(prev => ({ ...prev, content: newContent }));
    setHasUnsavedChanges(true);
    if (errors?.content) {
      setErrors(prev => ({ ...prev, content: null }));
    }
  }, [errors?.content]);

  const handleTagsChange = useCallback((newTags) => {
    setDocument(prev => ({ ...prev, tags: newTags }));
    setHasUnsavedChanges(true);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="pt-16 pb-20 md:pb-8">
          <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="space-y-6">
              <div className="h-8 bg-muted rounded skeleton" />
              <div className="h-96 bg-muted rounded skeleton" />
              <div className="flex space-x-4">
                <div className="h-10 w-24 bg-muted rounded skeleton" />
                <div className="h-10 w-24 bg-muted rounded skeleton" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16 pb-20 md:pb-8">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-foreground flex items-center space-x-3">
                <Icon name={isEditMode ? "Edit" : "Plus"} size={28} className="text-primary" />
                <span>{isEditMode ? 'Edit Document' : 'Create New Document'}</span>
              </h1>
              <p className="text-text-secondary mt-1">
                {isEditMode 
                  ? 'Make changes to your document and save when ready'
                  : 'Create a new knowledge document for your team'
                }
              </p>
            </div>
            
            <AutoSaveIndicator
              lastSaved={lastSaved}
              hasUnsavedChanges={hasUnsavedChanges}
              isSaving={isSaving}
              autoSaveEnabled={true}
            />
          </div>

          {/* Error Display */}
          {errors?.general && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="AlertCircle" size={20} className="text-error" />
                <p className="text-sm text-error font-medium">{errors?.general}</p>
              </div>
            </div>
          )}

          <div className="space-y-8">
            {/* Document Editor */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <DocumentEditor
                title={document?.title}
                content={document?.content}
                onTitleChange={handleTitleChange}
                onContentChange={handleContentChange}
                isLoading={isSaving || isGeneratingSummary}
                error={errors}
              />
            </div>

            {/* AI Summary Section */}
            {document?.summary && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-6">
                <div className="flex items-start space-x-3">
                  <Icon name="Brain" size={20} className="text-accent mt-1" />
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground mb-2">AI-Generated Summary</h3>
                    <p className="text-sm text-text-secondary leading-relaxed">{document?.summary}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tag Manager */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <TagManager
                tags={document?.tags}
                onTagsChange={handleTagsChange}
                onGenerateAITags={handleGenerateAITags}
                isGeneratingTags={isGeneratingTags}
                error={errors?.tags}
              />
            </div>

            {/* Document Actions */}
            <div className="bg-surface border border-border rounded-lg p-6">
              <DocumentActions
                onSave={handleSave}
                onGenerateSummary={handleGenerateSummary}
                onShowVersionHistory={() => setShowVersionHistory(true)}
                isSaving={isSaving}
                isGeneratingSummary={isGeneratingSummary}
                hasUnsavedChanges={hasUnsavedChanges}
                documentId={documentId}
                isValid={!errors?.title && !errors?.content}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Version History Modal */}
      <VersionHistoryModal
        isOpen={showVersionHistory}
        onClose={() => setShowVersionHistory(false)}
        documentId={documentId}
        onRestoreVersion={handleRestoreVersion}
      />
    </div>
  );
};

export default AddEditDocument;