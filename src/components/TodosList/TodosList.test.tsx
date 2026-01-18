import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodosList from './TodosList';
import * as useTodosHook from './useTodos';

vi.mock('./useTodos');

describe('TodosList', () => {
  const mockUseTodos = vi.mocked(useTodosHook.useTodos);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should display message when no user is selected', () => {
    mockUseTodos.mockReturnValue({
      filteredTodos: [],
      loading: false,
      error: null,
      selectedUserId: null,
      hideCompleted: false,
      setHideCompleted: vi.fn(),
      toggleTodo: vi.fn(),
      emptyMessage: 'No TODOs found',
      todos: [],
    });

    render(<TodosList />);
    expect(screen.getByText('Select a user to view their TODOs')).toBeInTheDocument();
  });

  it('should display loading state when loading', () => {
    mockUseTodos.mockReturnValue({
      filteredTodos: [],
      loading: true,
      error: null,
      selectedUserId: 1,
      hideCompleted: false,
      setHideCompleted: vi.fn(),
      toggleTodo: vi.fn(),
      emptyMessage: 'No TODOs found',
      todos: [],
    });

    render(<TodosList />);
    expect(screen.getByText('Loading TODOs...')).toBeInTheDocument();
  });
});
