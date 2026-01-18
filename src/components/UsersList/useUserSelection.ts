import { useCallback } from 'react';
import { useTodoStore } from '../../store/todoStore';

export const useUserSelection = () => {
  const { selectedUserId, fetchTodos } = useTodoStore();

  const handleShowTodos = useCallback(
    (userId: number) => {
      fetchTodos(userId);
    },
    [fetchTodos]
  );

  const isUserSelected = useCallback(
    (userId: number) => {
      return selectedUserId === userId;
    },
    [selectedUserId]
  );

  return {
    selectedUserId,
    handleShowTodos,
    isUserSelected,
  };
};
