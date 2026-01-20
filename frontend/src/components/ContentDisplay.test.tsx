import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import ContentDisplay from './ContentDisplay';
import * as contentServices from '../services/content';

// Mock the fetchModuleContent service
jest.mock('../services/content', () => ({
  fetchModuleContent: jest.fn(),
}));

const mockFetchModuleContent = contentServices.fetchModuleContent as jest.Mock;

describe('ContentDisplay', () => {
  it('renders loading state initially', () => {
    mockFetchModuleContent.mockReturnValueOnce(new Promise(() => {})); // Never resolve
    render(<ContentDisplay moduleId="m1" chapterId="c1" />);
    expect(screen.getByText(/loading content/i)).toBeInTheDocument();
  });

  it('renders fetched content', async () => {
    const testContent = '<h1>Test Chapter</h1><p>This is a test paragraph.</p>';
    mockFetchModuleContent.mockResolvedValueOnce(testContent);
    
    render(<ContentDisplay moduleId="m1" chapterId="c1" />);
    
    await waitFor(() => {
      expect(screen.getByText('Test Chapter')).toBeInTheDocument();
      expect(screen.getByText('This is a test paragraph.')).toBeInTheDocument();
    });
  });

  it('renders error message on fetch failure', async () => {
    mockFetchModuleContent.mockRejectedValueOnce(new Error('Network error'));
    
    render(<ContentDisplay moduleId="m1" chapterId="c1" />);
    
    await waitFor(() => {
      expect(screen.getByText(/failed to load content/i)).toBeInTheDocument();
    });
  });
});
