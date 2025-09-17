import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import QuestionInput from './components/QuestionInput';
import RecentQuestions from './components/RecentQuestions';
import AnswerCard from './components/AnswerCard';
import QuestionHistory from './components/QuestionHistory';
import LoadingState from './components/LoadingState';
import ErrorState from './components/ErrorState';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TeamQAndA = () => {
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recentQuestions, setRecentQuestions] = useState([]);
  const [questionHistory, setQuestionHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // Mock data for recent questions
  useEffect(() => {
    const mockRecentQuestions = [
      {
        id: 1,
        text: "How do we handle customer complaints according to our support guidelines?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        hasAnswer: true
      },
      {
        id: 2,
        text: "What are the security protocols for handling sensitive data?",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        hasAnswer: true
      },
      {
        id: 3,
        text: "Can you explain our project management workflow?",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        hasAnswer: false
      },
      {
        id: 4,
        text: "What is our policy on remote work arrangements?",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        hasAnswer: true
      }
    ];

    const mockQuestionHistory = [
      {
        id: 1,
        question: "How do we handle customer complaints according to our support guidelines?",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        hasAnswer: true,
        confidence: 0.92
      },
      {
        id: 2,
        question: "What are the security protocols for handling sensitive data?",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        hasAnswer: true,
        confidence: 0.87
      },
      {
        id: 3,
        question: "Can you explain our project management workflow?",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        hasAnswer: false,
        confidence: null
      },
      {
        id: 4,
        question: "What is our policy on remote work arrangements?",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        hasAnswer: true,
        confidence: 0.78
      },
      {
        id: 5,
        question: "How do we onboard new team members?",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        hasAnswer: true,
        confidence: 0.95
      }
    ];

    setRecentQuestions(mockRecentQuestions);
    setQuestionHistory(mockQuestionHistory);
  }, []);

  const handleAskQuestion = async (question) => {
    setCurrentQuestion(question);
    setCurrentAnswer(null);
    setError(null);
    setIsLoading(true);

    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 3000));

      // Mock AI response
      const mockAnswer = {
        id: Date.now(),
        question: question,
        response: `Based on your team's knowledge base, here's what I found regarding "${question}":\n\nAccording to our customer support guidelines document, we follow a structured approach to handling customer complaints:\n\n1. **Immediate Acknowledgment**: All complaints should be acknowledged within 2 hours during business hours\n2. **Investigation Process**: Assign a dedicated support representative to investigate the issue thoroughly\n3. **Resolution Timeline**: Most complaints should be resolved within 24-48 hours\n4. **Follow-up**: Always follow up with the customer to ensure satisfaction\n\nOur escalation process involves notifying the team lead for high-priority issues and the department manager for complaints that may require policy changes.`,
        confidence: 0.89,
        timestamp: new Date(),
        sources: [
          {
            id: 'doc-1',
            title: 'Customer Support Guidelines v2.1',
            author: 'Sarah Chen',
            relevance: 0.94
          },
          {
            id: 'doc-2',
            title: 'Team Communication Protocols',
            author: 'Mike Johnson',
            relevance: 0.76
          },
          {
            id: 'doc-3',
            title: 'Escalation Procedures Manual',
            author: 'Lisa Wang',
            relevance: 0.68
          }
        ]
      };

      setCurrentAnswer(mockAnswer);

      // Add to history
      const newHistoryItem = {
        id: Date.now(),
        question: question,
        timestamp: new Date(),
        hasAnswer: true,
        confidence: mockAnswer?.confidence
      };
      setQuestionHistory(prev => [newHistoryItem, ...prev]);

      // Update recent questions
      const newRecentQuestion = {
        id: Date.now(),
        text: question,
        timestamp: new Date(),
        hasAnswer: true
      };
      setRecentQuestions(prev => [newRecentQuestion, ...prev?.slice(0, 3)]);

    } catch (err) {
      setError('Failed to get an answer. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectQuestion = (questionText) => {
    handleAskQuestion(questionText);
  };

  const handleFeedback = (answerId, feedbackType) => {
    console.log(`Feedback for answer ${answerId}: ${feedbackType}`);
    // In a real app, this would send feedback to the backend
  };

  const handleClearHistory = () => {
    setQuestionHistory([]);
  };

  const handleRetry = () => {
    if (currentQuestion) {
      handleAskQuestion(currentQuestion);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                <Icon name="MessageCircleQuestion" size={20} className="text-accent" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Team Q&A</h1>
                <p className="text-text-secondary">Ask questions and get AI-powered answers from your knowledge base</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center space-x-6 text-sm text-text-secondary">
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} />
                <span>247 documents indexed</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="MessageCircle" size={16} />
                <span>{questionHistory?.length} questions asked</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Brain" size={16} className="text-accent" />
                <span>AI-powered search</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Question Input */}
              <QuestionInput 
                onAskQuestion={handleAskQuestion}
                isLoading={isLoading}
              />

              {/* Loading State */}
              {isLoading && (
                <LoadingState message="AI is analyzing your question..." />
              )}

              {/* Error State */}
              {error && !isLoading && (
                <ErrorState 
                  error={error}
                  onRetry={handleRetry}
                  onGoBack={() => {
                    setCurrentQuestion('');
                    setCurrentAnswer(null);
                    setError(null);
                  }}
                  type="general"
                />
              )}

              {/* Answer */}
              {currentAnswer && !isLoading && !error && (
                <AnswerCard 
                  answer={currentAnswer}
                  onFeedback={handleFeedback}
                />
              )}

              {/* Recent Questions */}
              {!currentAnswer && !isLoading && !error && (
                <RecentQuestions 
                  questions={recentQuestions}
                  onSelectQuestion={handleSelectQuestion}
                  isLoading={isLoading}
                />
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* History Toggle */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Question History</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowHistory(!showHistory)}
                  iconName={showHistory ? "ChevronUp" : "ChevronDown"}
                >
                  {showHistory ? 'Hide' : 'Show'}
                </Button>
              </div>

              {/* Question History */}
              {showHistory && (
                <QuestionHistory 
                  history={questionHistory}
                  onSelectQuestion={handleSelectQuestion}
                  onClearHistory={handleClearHistory}
                />
              )}

              {/* Quick Tips */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="Lightbulb" size={16} className="text-warning" />
                  <h4 className="font-medium text-foreground">Quick Tips</h4>
                </div>
                <ul className="space-y-2 text-sm text-text-secondary">
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={12} className="text-success mt-1 shrink-0" />
                    <span>Be specific in your questions for better results</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={12} className="text-success mt-1 shrink-0" />
                    <span>Ask about topics covered in your documents</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={12} className="text-success mt-1 shrink-0" />
                    <span>Use natural language - no need for keywords</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={12} className="text-success mt-1 shrink-0" />
                    <span>Rate answers to help improve AI responses</span>
                  </li>
                </ul>
              </div>

              {/* Knowledge Base Stats */}
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <Icon name="BarChart3" size={16} className="text-primary" />
                  <h4 className="font-medium text-foreground">Knowledge Base</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Total Documents</span>
                    <span className="font-medium text-foreground">247</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">Last Updated</span>
                    <span className="font-medium text-foreground">2 hours ago</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-secondary">AI Confidence</span>
                    <span className="font-medium text-success">89% avg</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeamQAndA;