import { useState, useEffect, useMemo } from 'react';
import { useTodoStore } from '../../store/todoStore';

const STORAGE_KEY_HIDE_COMPLETED = 'todos-manager-hide-completed';

const getStoredHideCompleted = (): boolean => {
  if (typeof window === 'undefined') return false;
  const stored = sessionStorage.getItem(STORAGE_KEY_HIDE_COMPLETED);
  return stored === 'true';
};

const setStoredHideCompleted = (value: boolean): void => {
  if (typeof window === 'undefined') return;
  sessionStorage.setItem(STORAGE_KEY_HIDE_COMPLETED, value.toString());
};

export const useTodos = () => {
  const { todos, loading, error, selectedUserId, toggleTodo } = useTodoStore();
  const [hideCompleted, setHideCompleted] = useState(getStoredHideCompleted);

  useEffect(() => {
    setStoredHideCompleted(hideCompleted);
  }, [hideCompleted]);

  const filteredTodos = useMemo(
    () => (hideCompleted ? todos.filter((todo) => !todo.completed) : todos),
    [todos, hideCompleted]
  );

  const hasCompletedTodos = useMemo(
    () => todos.some((todo) => todo.completed),
    [todos]
  );

  const emptyMessage = useMemo(() => {
    if (hideCompleted && hasCompletedTodos) {
      return 'All remaining TODOs are completed';
    }
    return 'No TODOs found';
  }, [hideCompleted, hasCompletedTodos]);

  return {
    todos,
    filteredTodos,
    loading,
    error,
    selectedUserId,
    hideCompleted,
    setHideCompleted,
    toggleTodo,
    emptyMessage,
  };
};
