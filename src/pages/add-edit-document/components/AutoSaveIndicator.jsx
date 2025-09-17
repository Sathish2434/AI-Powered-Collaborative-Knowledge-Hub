import React, { useEffect, useState } from 'react';
import Icon from '../../../components/AppIcon';

const AutoSaveIndicator = ({ 
  lastSaved, 
  hasUnsavedChanges, 
  isSaving,
  autoSaveEnabled = true 
}) => {
  const [timeAgo, setTimeAgo] = useState('');

  useEffect(() => {
    if (!lastSaved) return;

    const updateTimeAgo = () => {
      const now = new Date();
      const diff = now - lastSaved;
      const minutes = Math.floor(diff / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (minutes > 0) {
        setTimeAgo(`${minutes}m ago`);
      } else if (seconds > 0) {
        setTimeAgo(`${seconds}s ago`);
      } else {
        setTimeAgo('just now');
      }
    };

    updateTimeAgo();
    const interval = setInterval(updateTimeAgo, 1000);

    return () => clearInterval(interval);
  }, [lastSaved]);

  if (isSaving) {
    return (
      <div className="flex items-center space-x-2 text-sm text-accent">
        <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        <span>Saving...</span>
      </div>
    );
  }

  if (hasUnsavedChanges) {
    return (
      <div className="flex items-center space-x-2 text-sm text-warning">
        <Icon name="AlertCircle" size={16} />
        <span>Unsaved changes</span>
        {autoSaveEnabled && (
          <span className="text-xs text-text-secondary">• Auto-save in 30s</span>
        )}
      </div>
    );
  }

  if (lastSaved) {
    return (
      <div className="flex items-center space-x-2 text-sm text-success">
        <Icon name="CheckCircle" size={16} />
        <span>Saved {timeAgo}</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 text-sm text-text-secondary">
      <Icon name="FileText" size={16} />
      <span>New document</span>
    </div>
  );
};

export default AutoSaveIndicator;