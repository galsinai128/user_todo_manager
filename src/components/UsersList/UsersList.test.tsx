import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import UsersList from './UsersList';
import * as userStore from '../../store/userStore';
import * as useUserSelectionHook from './useUserSelection';

vi.mock('../../store/userStore');
vi.mock('./useUserSelection');

describe('UsersList', () => {
  const mockUseUserStore = vi.mocked(userStore.useUserStore);
  const mockUseUserSelection = vi.mocked(useUserSelectionHook.useUserSelection);

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should display loading message when loading', () => {
    mockUseUserStore.mockReturnValue({
      users: [],
      loading: true,
      error: null,
      fetchUsers: vi.fn(),
    });

    mockUseUserSelection.mockReturnValue({
      selectedUserId: null,
      handleShowTodos: vi.fn(),
      isUserSelected: vi.fn(() => false),
    });

    render(<UsersList />);
    expect(screen.getByText('Loading users...')).toBeInTheDocument();
  });

  it('should display error message when there is an error', () => {
    const mockError = new Error('Failed to fetch users');
    
    mockUseUserStore.mockReturnValue({
      users: [],
      loading: false,
      error: mockError,
      fetchUsers: vi.fn(),
    });

    mockUseUserSelection.mockReturnValue({
      selectedUserId: null,
      handleShowTodos: vi.fn(),
      isUserSelected: vi.fn(() => false),
    });

    render(<UsersList />);
    expect(screen.getByText(/error loading users/i)).toBeInTheDocument();
  });
});
