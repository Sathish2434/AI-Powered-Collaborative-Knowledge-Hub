import React from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      {/* Logo */}
      <Link to="/dashboard" className="inline-flex items-center space-x-3 group mb-6">
        <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
          <Icon name="BookOpen" size={28} color="white" />
        </div>
        <span className="text-2xl font-bold text-foreground">KnowledgeHub</span>
      </Link>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-foreground">Welcome Back</h1>
        <p className="text-text-secondary max-w-sm mx-auto">
          Sign in to access your AI-powered knowledge management system and collaborate with your team.
        </p>
      </div>

      {/* Value Proposition */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
        <div className="flex flex-col items-center space-y-1">
          <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Brain" size={16} className="text-accent" />
          </div>
          <span className="text-xs text-text-secondary font-medium">AI-Powered</span>
        </div>
        
        <div className="flex flex-col items-center space-y-1">
          <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
            <Icon name="Users" size={16} className="text-success" />
          </div>
          <span className="text-xs text-text-secondary font-medium">Team Collaboration</span>
        </div>
        
        <div className="flex flex-col items-center space-y-1">
          <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
            <Icon name="Search" size={16} className="text-warning" />
          </div>
          <span className="text-xs text-text-secondary font-medium">Smart Search</span>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;