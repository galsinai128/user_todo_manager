import Todo from '../Todo/Todo';
import { useTodos } from './useTodos';
import { useUserStore } from '../../store/userStore';
import styles from './TodosList.module.css';

interface TodosListProps {
  className?: string;
}

function TodosList({ className }: TodosListProps = {} as TodosListProps) {
  const {
    filteredTodos,
    loading,
    error,
    selectedUserId,
    hideCompleted,
    setHideCompleted,
    toggleTodo,
    emptyMessage,
  } = useTodos();

  const { users } = useUserStore();
  const selectedUser = selectedUserId ? users.find((user) => user.id === selectedUserId) : null;

  const containerClassName = className ? `${styles.container} ${className}` : styles.container;

  if (!selectedUserId) {
    return (
      <div className={containerClassName}>
        <div className={styles.empty}>Select a user to view their TODOs</div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className={containerClassName}>
        <div className={styles.loading}>Loading TODOs...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={containerClassName}>
        <div className={styles.error}>Error loading TODOs: {error.message}</div>
      </div>
    );
  }

  return (
    <div className={containerClassName}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {selectedUser ? `${selectedUser.name}'s` : ''} TODOs.
        </h2>
        <label className={styles.hideCompletedLabel}>
          <input
            type="checkbox"
            checked={hideCompleted}
            onChange={(e) => setHideCompleted(e.target.checked)}
            className={styles.hideCompletedCheckbox}
          />
          Hide completed
        </label>
      </div>
      <div className={styles.todosList}>
        {filteredTodos.length === 0 ? (
          <div className={styles.empty}>{emptyMessage}</div>
        ) : (
          filteredTodos.map((todo) => (
            <Todo key={todo.id} todo={todo} onToggle={toggleTodo} />
          ))
        )}
      </div>
    </div>
  );
}

export default TodosList;
