import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import User from './User';
import type { User as UserType } from '../../types/user';

describe('User', () => {
  const mockUser: UserType = {
    id: 1,
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    phone: '123-456-7890',
    website: 'johndoe.com',
    address: {
      street: '123 Main St',
      suite: 'Apt 4',
      city: 'New York',
      zipcode: '10001',
      geo: {
        lat: '40.7128',
        lng: '-74.0060',
      },
    },
    company: {
      name: 'Test Company',
      catchPhrase: 'Test phrase',
      bs: 'Test bs',
    },
  };

  const mockOnShowTodos = vi.fn();

  it('should render user name and username', () => {
    render(<User user={mockUser} isSelected={false} onShowTodos={mockOnShowTodos} />);
    expect(screen.getByText('John Doe')).toBeInTheDocument();
    expect(screen.getByText('@johndoe')).toBeInTheDocument();
  });

  it('should call onShowTodos when Show TODOs button is clicked', async () => {
    const user = userEvent.setup();
    render(<User user={mockUser} isSelected={false} onShowTodos={mockOnShowTodos} />);
    
    const button = screen.getByRole('button', { name: /show todos/i });
    await user.click(button);
    
    expect(mockOnShowTodos).toHaveBeenCalledWith(1);
  });
});
