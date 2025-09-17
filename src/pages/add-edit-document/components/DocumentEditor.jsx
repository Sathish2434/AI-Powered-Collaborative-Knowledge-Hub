import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const DocumentEditor = ({ 
  title, 
  content, 
  onTitleChange, 
  onContentChange, 
  isLoading = false,
  error = null 
}) => {
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (content) {
      const words = content?.trim()?.split(/\s+/)?.filter(word => word?.length > 0)?.length;
      setWordCount(words);
      setCharCount(content?.length);
    } else {
      setWordCount(0);
      setCharCount(0);
    }
  }, [content]);

  const handleContentChange = (e) => {
    const newContent = e?.target?.value;
    onContentChange(newContent);
  };

  const insertText = (textToInsert) => {
    const textarea = contentRef?.current;
    if (!textarea) return;

    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const currentContent = content || '';
    
    const newContent = currentContent?.substring(0, start) + textToInsert + currentContent?.substring(end);
    onContentChange(newContent);

    // Restore cursor position
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(start + textToInsert?.length, start + textToInsert?.length);
    }, 0);
  };

  const formatText = (format) => {
    const textarea = contentRef?.current;
    if (!textarea) return;

    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const selectedText = (content || '')?.substring(start, end);
    
    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText || 'bold text'}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText || 'italic text'}*`;
        break;
      case 'heading':
        formattedText = `## ${selectedText || 'Heading'}`;
        break;
      case 'list':
        formattedText = `- ${selectedText || 'List item'}`;
        break;
      case 'code':
        formattedText = `\`${selectedText || 'code'}\``;
        break;
      default:
        return;
    }

    insertText(formattedText);
  };

  return (
    <div className="space-y-6">
      {/* Title Input */}
      <div>
        <Input
          label="Document Title"
          type="text"
          placeholder="Enter document title..."
          value={title}
          onChange={(e) => onTitleChange(e?.target?.value)}
          required
          error={error?.title}
          className="text-lg font-semibold"
          disabled={isLoading}
        />
      </div>
      {/* Content Editor */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-foreground">
            Content <span className="text-error">*</span>
          </label>
          
          {/* Formatting Toolbar */}
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => formatText('bold')}
              disabled={isLoading}
              title="Bold (Ctrl+B)"
            >
              <Icon name="Bold" size={14} />
            </Button>
            
            <Button
              variant="ghost"
              size="xs"
              onClick={() => formatText('italic')}
              disabled={isLoading}
              title="Italic (Ctrl+I)"
            >
              <Icon name="Italic" size={14} />
            </Button>
            
            <Button
              variant="ghost"
              size="xs"
              onClick={() => formatText('heading')}
              disabled={isLoading}
              title="Heading"
            >
              <Icon name="Heading" size={14} />
            </Button>
            
            <Button
              variant="ghost"
              size="xs"
              onClick={() => formatText('list')}
              disabled={isLoading}
              title="List"
            >
              <Icon name="List" size={14} />
            </Button>
            
            <Button
              variant="ghost"
              size="xs"
              onClick={() => formatText('code')}
              disabled={isLoading}
              title="Code"
            >
              <Icon name="Code" size={14} />
            </Button>
          </div>
        </div>

        <div className="relative">
          <textarea
            ref={contentRef}
            value={content || ''}
            onChange={handleContentChange}
            placeholder="Start writing your document content here...\n\nYou can use markdown formatting:\n- **bold text**\n- *italic text*\n- ## headings\n- `code blocks`\n- - bullet points"
            className={`w-full h-96 p-4 bg-input border border-border rounded-lg text-base resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent font-mono leading-relaxed ${
              isLoading ? 'opacity-50 cursor-not-allowed' : ''
            } ${error?.content ? 'border-error' : ''}`}
            disabled={isLoading}
            style={{ minHeight: '384px' }}
          />
          
          {isLoading && (
            <div className="absolute inset-0 bg-background/50 flex items-center justify-center rounded-lg">
              <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg shadow-modal">
                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-sm text-foreground">Processing...</span>
              </div>
            </div>
          )}
        </div>

        {error?.content && (
          <p className="text-sm text-error">{error?.content}</p>
        )}

        {/* Word Count & Stats */}
        <div className="flex items-center justify-between text-xs text-text-secondary">
          <div className="flex items-center space-x-4">
            <span>{wordCount} words</span>
            <span>{charCount} characters</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="FileText" size={12} />
            <span>Markdown supported</span>
          </div>
        </div>
      </div>
      {/* Quick Insert Templates */}
      <div className="bg-muted/50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-foreground mb-3">Quick Insert</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('\n## Section Title\n\nContent goes here...\n')}
            disabled={isLoading}
            className="justify-start"
          >
            <Icon name="Heading2" size={14} className="mr-2" />
            Section
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('\n- Item 1\n- Item 2\n- Item 3\n')}
            disabled={isLoading}
            className="justify-start"
          >
            <Icon name="List" size={14} className="mr-2" />
            List
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('\n```\ncode block\n```\n')}
            disabled={isLoading}
            className="justify-start"
          >
            <Icon name="Code2" size={14} className="mr-2" />
            Code
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => insertText('\n> This is a quote\n')}
            disabled={isLoading}
            className="justify-start"
          >
            <Icon name="Quote" size={14} className="mr-2" />
            Quote
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DocumentEditor;