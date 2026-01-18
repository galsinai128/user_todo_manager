import { create } from 'zustand';
import * as E from 'fp-ts/Either';
import { getUsers } from '../api/users';
import type { User } from '../types/user';

interface UserState {
  users: User[];
  loading: boolean;
  error: Error | null;
  fetchUsers: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false,
  error: null,
  fetchUsers: async () => {
    set({ loading: true, error: null });
    const result = await getUsers()();
    
    if (E.isLeft(result)) {
      set({ loading: false, error: result.left, users: [] });
    } else {
      set({ loading: false, error: null, users: result.right });
    }
  },
}));

// Fetch users on initial load
if (typeof window !== 'undefined') {
  console.log('fetching users');
  useUserStore.getState().fetchUsers();
}
