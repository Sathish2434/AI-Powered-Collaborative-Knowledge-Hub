import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DocumentActions = ({ 
  onSave, 
  onGenerateSummary, 
  onShowVersionHistory,
  isSaving = false,
  isGeneratingSummary = false,
  hasUnsavedChanges = false,
  documentId = null,
  isValid = true
}) => {
  const navigate = useNavigate();
  const [showUnsavedWarning, setShowUnsavedWarning] = useState(false);

  const handleCancel = () => {
    if (hasUnsavedChanges) {
      setShowUnsavedWarning(true);
    } else {
      navigate('/dashboard');
    }
  };

  const confirmCancel = () => {
    setShowUnsavedWarning(false);
    navigate('/dashboard');
  };

  const handleSave = async () => {
    if (!isValid) return;
    
    try {
      await onSave();
    } catch (error) {
      console.error('Save failed:', error);
    }
  };

  return (
    <>
      <div className="space-y-4">
        {/* Primary Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Button
              variant="default"
              onClick={handleSave}
              loading={isSaving}
              disabled={!isValid || isSaving || isGeneratingSummary}
              iconName="Save"
              iconPosition="left"
            >
              {isSaving ? 'Saving...' : 'Save Document'}
            </Button>
            
            <Button
              variant="outline"
              onClick={handleCancel}
              disabled={isSaving || isGeneratingSummary}
              iconName="X"
              iconPosition="left"
            >
              Cancel
            </Button>
          </div>

          {/* Save Status Indicator */}
          {hasUnsavedChanges && !isSaving && (
            <div className="flex items-center space-x-2 text-sm text-warning">
              <Icon name="AlertCircle" size={16} />
              <span>Unsaved changes</span>
            </div>
          )}
          
          {isSaving && (
            <div className="flex items-center space-x-2 text-sm text-accent">
              <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              <span>Saving...</span>
            </div>
          )}
        </div>

        {/* AI Actions */}
        <div className="bg-muted/50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Brain" size={16} className="text-accent" />
            <span>AI-Powered Features</span>
          </h4>
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={onGenerateSummary}
              loading={isGeneratingSummary}
              disabled={isGeneratingSummary || isSaving}
              iconName="FileText"
              iconPosition="left"
            >
              {isGeneratingSummary ? 'Generating...' : 'Generate Summary'}
            </Button>
            
            {documentId && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onShowVersionHistory}
                disabled={isSaving || isGeneratingSummary}
                iconName="History"
                iconPosition="left"
              >
                Version History
              </Button>
            )}
          </div>
          
          <p className="text-xs text-text-secondary mt-2">
            AI features help enhance your document with automatic summaries and intelligent tagging
          </p>
        </div>

        {/* Mobile Actions */}
        <div className="md:hidden fixed bottom-20 left-4 right-4 z-50">
          <div className="bg-surface border border-border rounded-lg p-3 shadow-modal">
            <div className="flex items-center space-x-2">
              <Button
                variant="default"
                onClick={handleSave}
                loading={isSaving}
                disabled={!isValid || isSaving}
                iconName="Save"
                fullWidth
              >
                {isSaving ? 'Saving...' : 'Save'}
              </Button>
              
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={isSaving}
                iconName="X"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Unsaved Changes Warning Modal */}
      {showUnsavedWarning && (
        <div className="fixed inset-0 z-300 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setShowUnsavedWarning(false)} />
          
          <div className="relative bg-surface border border-border rounded-lg p-6 w-full max-w-md shadow-modal animate-scale-in">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center shrink-0">
                <Icon name="AlertTriangle" size={20} className="text-warning" />
              </div>
              
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Unsaved Changes
                </h3>
                <p className="text-sm text-text-secondary mb-4">
                  You have unsaved changes that will be lost if you leave this page. Are you sure you want to continue?
                </p>
                
                <div className="flex items-center space-x-3">
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={confirmCancel}
                    iconName="Trash2"
                    iconPosition="left"
                  >
                    Discard Changes
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowUnsavedWarning(false)}
                  >
                    Keep Editing
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default DocumentActions;