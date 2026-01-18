import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Todo from './Todo';
import type { Todo as TodoType } from '../../types/todo';

describe('Todo', () => {
  const mockTodo: TodoType = {
    id: 1,
    userId: 1,
    title: 'Test todo',
    completed: false,
  };

  const mockOnToggle = vi.fn();

  it('should render todo title', () => {
    render(<Todo todo={mockTodo} onToggle={mockOnToggle} />);
    expect(screen.getByText('Test todo')).toBeInTheDocument();
  });

  it('should call onToggle when checkbox is clicked', async () => {
    const user = userEvent.setup();
    render(<Todo todo={mockTodo} onToggle={mockOnToggle} />);
    
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    
    expect(mockOnToggle).toHaveBeenCalledWith(1);
  });
});
