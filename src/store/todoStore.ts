import { create } from 'zustand';
import * as E from 'fp-ts/Either';
import { getTodos } from '../api/todos';
import type { Todo } from '../types/todo';

interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: Error | null;
  selectedUserId: number | null;
  fetchTodos: (userId: number) => Promise<void>;
  toggleTodo: (todoId: number) => void;
}

const STORAGE_KEY_SELECTED_USER = 'todos-manager-selected-user-id';

const getStoredSelectedUserId = (): number | null => {
  if (typeof window === 'undefined') return null;
  const stored = sessionStorage.getItem(STORAGE_KEY_SELECTED_USER);
  return stored ? Number.parseInt(stored, 10) : null;
};

const setStoredSelectedUserId = (userId: number | null): void => {
  if (typeof window === 'undefined') return;
  if (userId === null) {
    sessionStorage.removeItem(STORAGE_KEY_SELECTED_USER);
  } else {
    sessionStorage.setItem(STORAGE_KEY_SELECTED_USER, userId.toString());
  }
};

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  loading: false,
  error: null,
  selectedUserId: getStoredSelectedUserId(),
  fetchTodos: async (userId: number) => {
    set({ loading: true, error: null, selectedUserId: userId });
    setStoredSelectedUserId(userId);
    const result = await getTodos(userId)();
    
    if (E.isLeft(result)) {
      set({ loading: false, error: result.left, todos: [] });
    } else {
      set({ loading: false, error: null, todos: result.right });
    }
  },
  toggleTodo: (todoId: number) => {
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === todoId ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  },
}));

// Fetch todos on mount if selectedUserId is restored from sessionStorage
if (typeof window !== 'undefined') {
  const storedUserId = getStoredSelectedUserId();
  if (storedUserId !== null) {
    useTodoStore.getState().fetchTodos(storedUserId);
  }
}
