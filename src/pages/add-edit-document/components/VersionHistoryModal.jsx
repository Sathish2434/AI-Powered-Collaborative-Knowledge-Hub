import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VersionHistoryModal = ({ 
  isOpen, 
  onClose, 
  documentId,
  onRestoreVersion 
}) => {
  const [versions, setVersions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVersion, setSelectedVersion] = useState(null);
  const [isRestoring, setIsRestoring] = useState(false);

  // Mock version history data
  useEffect(() => {
    if (isOpen && documentId) {
      setIsLoading(true);
      
      // Simulate API call
      setTimeout(() => {
        const mockVersions = [
          {
            id: 'v1.3',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
            author: 'Sarah Chen',
            changes: 'Updated introduction section and added new examples',
            size: '2.4 KB',
            isCurrent: true
          },
          {
            id: 'v1.2',
            timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
            author: 'Mike Johnson',
            changes: 'Fixed formatting issues and corrected typos',
            size: '2.1 KB',
            isCurrent: false
          },
          {
            id: 'v1.1',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
            author: 'Sarah Chen',
            changes: 'Added technical specifications and requirements',
            size: '1.8 KB',
            isCurrent: false
          },
          {
            id: 'v1.0',
            timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
            author: 'David Kim',
            changes: 'Initial document creation',
            size: '1.2 KB',
            isCurrent: false
          }
        ];
        
        setVersions(mockVersions);
        setIsLoading(false);
      }, 1000);
    }
  }, [isOpen, documentId]);

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (hours < 1) return 'Less than an hour ago';
    if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (days === 1) return 'Yesterday';
    return `${days} days ago`;
  };

  const handleRestore = async (version) => {
    if (version?.isCurrent) return;
    
    setIsRestoring(true);
    setSelectedVersion(version?.id);
    
    try {
      await onRestoreVersion(version);
      onClose();
    } catch (error) {
      console.error('Failed to restore version:', error);
    } finally {
      setIsRestoring(false);
      setSelectedVersion(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-300 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface border border-border rounded-lg w-full max-w-2xl max-h-[80vh] shadow-modal animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <Icon name="History" size={24} className="text-primary" />
            <div>
              <h2 className="text-xl font-semibold text-foreground">Version History</h2>
              <p className="text-sm text-text-secondary">
                Track changes and restore previous versions
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
          >
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto max-h-96">
          {isLoading ? (
            <div className="p-6 space-y-4">
              {[...Array(4)]?.map((_, i) => (
                <div key={i} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                  <div className="w-12 h-12 bg-muted rounded-full skeleton" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 bg-muted rounded skeleton" />
                    <div className="h-3 bg-muted rounded w-3/4 skeleton" />
                    <div className="h-3 bg-muted rounded w-1/2 skeleton" />
                  </div>
                </div>
              ))}
            </div>
          ) : versions?.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <Icon name="History" size={48} className="text-muted-foreground mb-3" />
              <h3 className="font-medium text-foreground mb-1">No Version History</h3>
              <p className="text-sm text-text-secondary">
                Version history will appear here as you make changes
              </p>
            </div>
          ) : (
            <div className="p-6 space-y-4">
              {versions?.map((version, index) => (
                <div
                  key={version?.id}
                  className={`flex items-start space-x-4 p-4 border rounded-lg transition-all duration-200 micro-interaction animate-fade-in ${
                    version?.isCurrent 
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Version Icon */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    version?.isCurrent 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-text-secondary'
                  }`}>
                    {version?.isCurrent ? (
                      <Icon name="CheckCircle" size={20} />
                    ) : (
                      <Icon name="Clock" size={20} />
                    )}
                  </div>

                  {/* Version Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="font-medium text-foreground">
                        Version {version?.id}
                      </h4>
                      {version?.isCurrent && (
                        <span className="px-2 py-0.5 bg-primary text-primary-foreground text-xs font-medium rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    
                    <p className="text-sm text-text-secondary mb-2">
                      {version?.changes}
                    </p>
                    
                    <div className="flex items-center space-x-4 text-xs text-text-secondary">
                      <span className="flex items-center space-x-1">
                        <Icon name="User" size={12} />
                        <span>{version?.author}</span>
                      </span>
                      
                      <span className="flex items-center space-x-1">
                        <Icon name="Clock" size={12} />
                        <span>{formatTimestamp(version?.timestamp)}</span>
                      </span>
                      
                      <span className="flex items-center space-x-1">
                        <Icon name="HardDrive" size={12} />
                        <span>{version?.size}</span>
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    {!version?.isCurrent && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleRestore(version)}
                        loading={isRestoring && selectedVersion === version?.id}
                        disabled={isRestoring}
                        iconName="RotateCcw"
                        iconPosition="left"
                      >
                        Restore
                      </Button>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      title="View details"
                    >
                      <Icon name="Eye" size={16} />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="text-sm text-text-secondary">
            {versions?.length} version{versions?.length !== 1 ? 's' : ''} available
          </div>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VersionHistoryModal;