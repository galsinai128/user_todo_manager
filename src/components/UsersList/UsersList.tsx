import { useUserStore } from '../../store/userStore';
import { useUserSelection } from './useUserSelection';
import User from '../User/User';
import TodosList from '../TodosList/TodosList';
import styles from './UsersList.module.css';

function UsersList() {
  const { users, loading, error } = useUserStore();
  const { handleShowTodos, isUserSelected, selectedUserRef } = useUserSelection();

  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>Loading users...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>Error loading users: {error.message}</div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>No users found</div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.usersList}>
        {users.map((user) => {
          const isSelected = isUserSelected(user.id);
          return (
            <div 
              key={user.id}
              ref={isSelected ? selectedUserRef : null}
            >
              <User 
                user={user} 
                isSelected={isSelected}
                onShowTodos={handleShowTodos}
              />
              {isSelected && (
                <div className={styles.mobileTodos}>
                  <TodosList className={styles.mobileTodosContainer} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UsersList;
