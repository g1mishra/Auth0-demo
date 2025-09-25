import React, { useState } from 'react';
import { Button, Card, CardBody, CardHeader } from 'reactstrap';

const JsonViewer = ({ data, title = "JSON Response" }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy JSON:', err);
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const renderJsonWithSyntaxHighlight = (jsonStr) => {
    return jsonStr
      .replace(/(".*?")\s*:/g, '<span style="color: #0366d6;">$1</span>:') // Keys in blue
      .replace(/:\s*(".*?")/g, ': <span style="color: #28a745;">$1</span>') // String values in green
      .replace(/:\s*(\d+)/g, ': <span style="color: #e36209;">$1</span>') // Numbers in orange
      .replace(/:\s*(true|false|null)/g, ': <span style="color: #6f42c1;">$1</span>'); // Booleans/null in purple
  };

  return (
    <Card className="mt-3">
      <CardHeader className="d-flex justify-content-between align-items-center py-2">
        <h6 className="mb-0">{title}</h6>
        <div>
          <Button 
            size="sm" 
            color="outline-secondary" 
            onClick={toggleExpanded}
            className="me-2"
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
          <Button 
            size="sm" 
            color="outline-primary" 
            onClick={handleCopy}
          >
            {copied ? 'Copied!' : 'Copy'}
          </Button>
        </div>
      </CardHeader>
      {isExpanded && (
        <CardBody>
          <pre 
            style={{
              backgroundColor: '#f8f9fa',
              border: '1px solid #dee2e6',
              borderRadius: '0.375rem',
              padding: '1rem',
              fontSize: '0.875rem',
              overflow: 'auto',
              maxHeight: '400px',
              margin: 0,
              fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace'
            }}
            dangerouslySetInnerHTML={{ 
              __html: renderJsonWithSyntaxHighlight(jsonString) 
            }}
          />
        </CardBody>
      )}
    </Card>
  );
};

export default JsonViewer;