import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActions = ({ className = "" }) => {
  const quickActions = [
    {
      title: 'Create Document',
      description: 'Start writing a new document',
      icon: 'Plus',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
      borderColor: 'border-primary/20',
      path: '/add-edit-document',
      primary: true
    },
    {
      title: 'Search Knowledge',
      description: 'Find documents and answers',
      icon: 'Search',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
      borderColor: 'border-accent/20',
      path: '/search-results'
    },
    {
      title: 'Team Q&A',
      description: 'Ask questions to the team',
      icon: 'MessageCircleQuestion',
      color: 'text-success',
      bgColor: 'bg-success/10',
      borderColor: 'border-success/20',
      path: '/team-q-and-a'
    },
    {
      title: 'AI Analysis',
      description: 'Get AI insights on documents',
      icon: 'Brain',
      color: 'text-warning',
      bgColor: 'bg-warning/10',
      borderColor: 'border-warning/20',
      path: '/ai-analysis',
      aiFeature: true
    }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <Button variant="ghost" size="sm" iconName="MoreHorizontal" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions?.map((action, index) => (
          <Link
            key={action?.title}
            to={action?.path}
            className={`block p-4 rounded-lg border transition-all duration-200 micro-interaction hover:shadow-md group animate-fade-in ${action?.bgColor} ${action?.borderColor} ${
              action?.primary ? 'ring-2 ring-primary/20' : ''
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action?.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                <Icon name={action?.icon} size={20} className={action?.color} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                    {action?.title}
                  </h4>
                  {action?.aiFeature && (
                    <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
                  )}
                </div>
                <p className="text-sm text-text-secondary">
                  {action?.description}
                </p>
              </div>
              
              <Icon 
                name="ArrowRight" 
                size={16} 
                className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" 
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;