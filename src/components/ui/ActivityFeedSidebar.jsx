import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Image from '../AppImage';

const ActivityFeedSidebar = ({ 
  isCollapsed = false, 
  onToggle,
  className = ""
}) => {
  const [activities, setActivities] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // 'all', 'documents', 'comments', 'ai'

  // Mock activity data - replace with real API call
  useEffect(() => {
    const mockActivities = [
      {
        id: 1,
        type: 'document_created',
        user: { name: 'Sarah Chen', avatar: null },
        document: { title: 'Q4 Marketing Strategy', id: 'doc-1' },
        timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
        icon: 'FileText',
        color: 'text-success'
      },
      {
        id: 2,
        type: 'ai_analysis',
        user: { name: 'AI Assistant', avatar: null },
        document: { title: 'Product Requirements Doc', id: 'doc-2' },
        timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
        icon: 'Brain',
        color: 'text-accent',
        aiGenerated: true
      },
      {
        id: 3,
        type: 'comment_added',
        user: { name: 'Mike Johnson', avatar: null },
        document: { title: 'Team Onboarding Guide', id: 'doc-3' },
        timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
        icon: 'MessageCircle',
        color: 'text-warning'
      },
      {
        id: 4,
        type: 'document_shared',
        user: { name: 'Lisa Wang', avatar: null },
        document: { title: 'API Documentation', id: 'doc-4' },
        timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
        icon: 'Share2',
        color: 'text-primary'
      },
      {
        id: 5,
        type: 'document_updated',
        user: { name: 'David Kim', avatar: null },
        document: { title: 'Security Guidelines', id: 'doc-5' },
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        icon: 'Edit',
        color: 'text-secondary'
      }
    ];

    setTimeout(() => {
      setActivities(mockActivities);
      setIsLoading(false);
    }, 1000);
  }, []);

  const getActivityMessage = (activity) => {
    switch (activity?.type) {
      case 'document_created':
        return 'created';
      case 'document_updated':
        return 'updated';
      case 'document_shared':
        return 'shared';
      case 'comment_added':
        return 'commented on';
      case 'ai_analysis':
        return 'analyzed';
      default:
        return 'interacted with';
    }
  };

  const getRelativeTime = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const filteredActivities = activities?.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'documents') return ['document_created', 'document_updated', 'document_shared']?.includes(activity?.type);
    if (filter === 'comments') return activity?.type === 'comment_added';
    if (filter === 'ai') return activity?.type === 'ai_analysis';
    return true;
  });

  const filterOptions = [
    { value: 'all', label: 'All Activity', icon: 'Activity' },
    { value: 'documents', label: 'Documents', icon: 'FileText' },
    { value: 'comments', label: 'Comments', icon: 'MessageCircle' },
    { value: 'ai', label: 'AI Actions', icon: 'Brain' }
  ];

  if (isCollapsed) {
    return (
      <div className={`fixed right-4 top-20 z-100 ${className}`}>
        <Button
          variant="default"
          size="icon"
          onClick={onToggle}
          className="shadow-modal"
        >
          <Icon name="Activity" size={20} />
        </Button>
      </div>
    );
  }

  return (
    <div className={`fixed right-0 top-16 bottom-0 w-80 bg-surface border-l border-border z-100 flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="Activity" size={20} className="text-primary" />
          <h3 className="font-semibold text-foreground">Recent Activity</h3>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
        >
          <Icon name="X" size={16} />
        </Button>
      </div>
      {/* Filter Tabs */}
      <div className="flex items-center space-x-1 p-3 border-b border-border overflow-x-auto">
        {filterOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => setFilter(option?.value)}
            className={`flex items-center space-x-1 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all duration-200 micro-interaction ${
              filter === option?.value
                ? 'bg-primary text-primary-foreground'
                : 'text-text-secondary hover:text-text-primary hover:bg-muted'
            }`}
          >
            <Icon name={option?.icon} size={14} />
            <span>{option?.label}</span>
          </button>
        ))}
      </div>
      {/* Activity Feed */}
      <div className="flex-1 overflow-y-auto">
        {isLoading ? (
          <div className="p-4 space-y-4">
            {[...Array(5)]?.map((_, i) => (
              <div key={i} className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-muted rounded-full skeleton" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded skeleton" />
                  <div className="h-3 bg-muted rounded w-3/4 skeleton" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredActivities?.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-6">
            <Icon name="Activity" size={48} className="text-muted-foreground mb-3" />
            <h4 className="font-medium text-foreground mb-1">No recent activity</h4>
            <p className="text-sm text-text-secondary">
              Activity will appear here as team members interact with documents
            </p>
          </div>
        ) : (
          <div className="p-3 space-y-3">
            {filteredActivities?.map((activity, index) => (
              <div 
                key={activity?.id} 
                className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200 micro-interaction animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* User Avatar */}
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center shrink-0">
                  {activity?.user?.avatar ? (
                    <Image 
                      src={activity?.user?.avatar} 
                      alt={activity?.user?.name}
                      className="w-8 h-8 rounded-full"
                    />
                  ) : activity?.aiGenerated ? (
                    <Icon name="Brain" size={16} className="text-accent" />
                  ) : (
                    <Icon name="User" size={16} className="text-text-secondary" />
                  )}
                </div>

                {/* Activity Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start space-x-2">
                    <Icon 
                      name={activity?.icon} 
                      size={14} 
                      className={`mt-0.5 shrink-0 ${activity?.color}`} 
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">
                        <span className="font-medium">{activity?.user?.name}</span>
                        {' '}
                        <span className="text-text-secondary">
                          {getActivityMessage(activity)}
                        </span>
                        {' '}
                        <Link 
                          to={`/document/${activity?.document?.id}`}
                          className="font-medium text-primary hover:underline"
                        >
                          {activity?.document?.title}
                        </Link>
                      </p>
                      
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs text-text-secondary font-mono">
                          {getRelativeTime(activity?.timestamp)}
                        </span>
                        {activity?.aiGenerated && (
                          <div className="flex items-center space-x-1">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                            <span className="text-xs text-accent font-medium">AI</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Footer */}
      <div className="p-3 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          iconName="ExternalLink"
          iconPosition="right"
          asChild
        >
          <Link to="/activity">View All Activity</Link>
        </Button>
      </div>
    </div>
  );
};

export default ActivityFeedSidebar;