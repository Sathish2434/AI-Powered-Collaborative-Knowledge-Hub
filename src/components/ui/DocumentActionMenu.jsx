import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const DocumentActionMenu = ({ 
  document, 
  onEdit, 
  onDelete, 
  onShare, 
  onDuplicate, 
  onExport,
  onAIAnalyze,
  position = 'bottom-right',
  trigger = 'click'
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingAction, setLoadingAction] = useState(null);

  const handleAction = async (action, callback) => {
    if (!callback) return;
    
    setLoadingAction(action);
    setIsLoading(true);
    
    try {
      await callback(document);
    } catch (error) {
      console.error(`Error executing ${action}:`, error);
    } finally {
      setIsLoading(false);
      setLoadingAction(null);
      setIsOpen(false);
    }
  };

  const menuItems = [
    {
      id: 'edit',
      label: 'Edit Document',
      icon: 'Edit',
      onClick: onEdit,
      variant: 'default'
    },
    {
      id: 'ai-analyze',
      label: 'AI Analysis',
      icon: 'Brain',
      onClick: onAIAnalyze,
      variant: 'accent',
      aiFeature: true
    },
    {
      id: 'share',
      label: 'Share',
      icon: 'Share2',
      onClick: onShare,
      variant: 'default'
    },
    {
      id: 'duplicate',
      label: 'Duplicate',
      icon: 'Copy',
      onClick: onDuplicate,
      variant: 'default'
    },
    {
      id: 'export',
      label: 'Export',
      icon: 'Download',
      onClick: onExport,
      variant: 'default'
    },
    {
      id: 'delete',
      label: 'Delete',
      icon: 'Trash2',
      onClick: onDelete,
      variant: 'destructive',
      separator: true
    }
  ];

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'top-full left-0 mt-2';
      case 'bottom-right':
        return 'top-full right-0 mt-2';
      case 'top-left':
        return 'bottom-full left-0 mb-2';
      case 'top-right':
        return 'bottom-full right-0 mb-2';
      default:
        return 'top-full right-0 mt-2';
    }
  };

  return (
    <div className="relative">
      {/* Trigger Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        onMouseEnter={trigger === 'hover' ? () => setIsOpen(true) : undefined}
        onMouseLeave={trigger === 'hover' ? () => setIsOpen(false) : undefined}
        className="micro-interaction"
        disabled={isLoading}
      >
        <Icon name="MoreVertical" size={16} />
      </Button>
      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-200" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Menu */}
          <div className={`absolute z-300 w-48 bg-popover border border-border rounded-lg shadow-modal animate-scale-in ${getPositionClasses()}`}>
            <div className="py-2">
              {menuItems?.map((item, index) => {
                if (!item?.onClick) return null;
                
                const isLoadingThis = loadingAction === item?.id;
                
                return (
                  <div key={item?.id}>
                    {item?.separator && index > 0 && (
                      <div className="my-1 border-t border-border" />
                    )}
                    <button
                      onClick={() => handleAction(item?.id, item?.onClick)}
                      disabled={isLoading}
                      className={`w-full flex items-center space-x-3 px-3 py-2 text-sm font-medium text-left transition-all duration-200 micro-interaction ${
                        item?.variant === 'destructive' ?'text-error hover:bg-error/10'
                          : item?.aiFeature
                          ? 'text-accent hover:bg-accent/10' :'text-popover-foreground hover:bg-muted'
                      } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      {isLoadingThis ? (
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <Icon name={item?.icon} size={16} />
                      )}
                      <span>{item?.label}</span>
                      {item?.aiFeature && !isLoadingThis && (
                        <div className="ml-auto">
                          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                        </div>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default DocumentActionMenu;