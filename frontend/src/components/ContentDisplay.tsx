import React, { useEffect, useState } from 'react';
import { fetchModuleContent } from '../services/content';

interface ContentDisplayProps {
  moduleId: string;
  chapterId: string;
}

const ContentDisplay: React.FC<ContentDisplayProps> = ({ moduleId, chapterId }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getContent = async () => {
      setLoading(true);
      setError(null);
      try {
        const fetchedContent = await fetchModuleContent(moduleId, chapterId);
        setContent(fetchedContent);
      } catch (err) {
        setError('Failed to load content.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    getContent();
  }, [moduleId, chapterId]);

  if (loading) {
    return <div>Loading content...</div>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>{error}</div>;
  }

  return (
    <div className="content-display" dangerouslySetInnerHTML={{ __html: content }} />
  );
};

export default ContentDisplay;
