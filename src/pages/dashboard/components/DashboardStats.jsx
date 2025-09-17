import React from 'react';
import Icon from '../../../components/AppIcon';

const DashboardStats = ({ stats = {}, className = "" }) => {
  const defaultStats = {
    totalDocuments: 0,
    recentDocuments: 0,
    totalViews: 0,
    aiEnhanced: 0,
    teamMembers: 0,
    pendingReviews: 0,
    ...stats
  };

  const statItems = [
    {
      label: 'Total Documents',
      value: defaultStats?.totalDocuments,
      icon: 'FileText',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      change: '+12%',
      changeType: 'positive'
    },
    {
      label: 'Recent Activity',
      value: defaultStats?.recentDocuments,
      icon: 'Activity',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      change: '+8%',
      changeType: 'positive'
    },
    {
      label: 'Total Views',
      value: defaultStats?.totalViews?.toLocaleString(),
      icon: 'Eye',
      color: 'text-success',
      bgColor: 'bg-success/10',
      change: '+24%',
      changeType: 'positive'
    },
    {
      label: 'AI Enhanced',
      value: defaultStats?.aiEnhanced,
      icon: 'Brain',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      change: '+45%',
      changeType: 'positive'
    },
    {
      label: 'Team Members',
      value: defaultStats?.teamMembers,
      icon: 'Users',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
      change: '+3',
      changeType: 'positive'
    },
    {
      label: 'Pending Reviews',
      value: defaultStats?.pendingReviews,
      icon: 'Clock',
      color: 'text-error',
      bgColor: 'bg-error/10',
      change: '-2',
      changeType: 'negative'
    }
  ];

  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 ${className}`}>
      {statItems?.map((item, index) => (
        <div
          key={item?.label}
          className="bg-card border border-border rounded-lg p-4 hover:shadow-md transition-all duration-200 micro-interaction animate-fade-in"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item?.bgColor}`}>
              <Icon name={item?.icon} size={20} className={item?.color} />
            </div>
            
            <div className={`flex items-center space-x-1 text-xs font-medium ${
              item?.changeType === 'positive' ? 'text-success' : 'text-error'
            }`}>
              <Icon 
                name={item?.changeType === 'positive' ? 'TrendingUp' : 'TrendingDown'} 
                size={12} 
              />
              <span>{item?.change}</span>
            </div>
          </div>
          
          <div>
            <div className="text-2xl font-bold text-foreground mb-1">
              {item?.value}
            </div>
            <div className="text-sm text-text-secondary">
              {item?.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;