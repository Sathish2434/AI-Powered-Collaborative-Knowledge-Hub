import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const navigationItems = [
    { label: 'Dashboard', path: '/dashboard', icon: 'LayoutDashboard' },
    { label: 'Search', path: '/search-results', icon: 'Search' },
    { label: 'Q&A', path: '/team-q-and-a', icon: 'MessageCircleQuestion' },
  ];

  const isActive = (path) => location?.pathname === path;

  const Logo = () => (
    <Link to="/dashboard" className="flex items-center space-x-2 group">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
        <Icon name="BookOpen" size={20} color="white" />
      </div>
      <span className="text-xl font-semibold text-foreground">KnowledgeHub</span>
    </Link>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-100 bg-surface border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 micro-interaction ${
                isActive(item?.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-text-secondary hover:text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={item?.icon} size={18} />
              <span>{item?.label}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-3">
          <Button
            variant="default"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            asChild
          >
            <Link to="/add-edit-document">Add Document</Link>
          </Button>
          
          <Button variant="ghost" size="icon">
            <Icon name="Bell" size={20} />
          </Button>
          
          <Button variant="ghost" size="icon">
            <Icon name="Settings" size={20} />
          </Button>
          
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
            <Icon name="User" size={16} />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
        </Button>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-surface border-t border-border animate-slide-up">
          <nav className="px-4 py-3 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(item?.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-secondary hover:text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
              </Link>
            ))}
            
            <div className="pt-3 border-t border-border mt-3">
              <Link
                to="/add-edit-document"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium bg-primary text-primary-foreground"
              >
                <Icon name="Plus" size={20} />
                <span>Add Document</span>
              </Link>
            </div>
            
            <div className="flex items-center justify-around pt-3 border-t border-border mt-3">
              <Button variant="ghost" size="icon">
                <Icon name="Bell" size={20} />
              </Button>
              <Button variant="ghost" size="icon">
                <Icon name="Settings" size={20} />
              </Button>
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                <Icon name="User" size={16} />
              </div>
            </div>
          </nav>
        </div>
      )}
      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-100 bg-surface border-t border-border">
        <nav className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                isActive(item?.path)
                  ? 'text-primary' :'text-text-secondary'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span>{item?.label}</span>
            </Link>
          ))}
          
          <Link
            to="/add-edit-document"
            className="flex flex-col items-center space-y-1 px-3 py-2 rounded-lg text-xs font-medium text-primary"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="Plus" size={16} color="white" />
            </div>
            <span>Add</span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;