import { useCallback, useEffect, useRef } from 'react';
import { useTodoStore } from '../../store/todoStore';
import { useUserStore } from '../../store/userStore';

export const useUserSelection = () => {
  const { selectedUserId, fetchTodos } = useTodoStore();
  const { users, loading } = useUserStore();
  const selectedUserRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to selected user after users are loaded
  useEffect(() => {
    if (!loading && selectedUserId !== null && selectedUserRef.current && users.length > 0) {
      // Use setTimeout to ensure DOM is fully rendered
      setTimeout(() => {
        selectedUserRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }, 100);
    }
  }, [loading, selectedUserId, users.length]);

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
    selectedUserRef,
  };
};
