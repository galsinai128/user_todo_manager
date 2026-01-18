import { useUserStore } from '../../store/userStore';
import { useUserSelection } from './useUserSelection';
import User from '../User/User';
import TodosList from '../TodosList/TodosList';
import styles from './UsersList.module.css';

function UsersList() {
  const { users, loading, error } = useUserStore();
  const { handleShowTodos, isUserSelected } = useUserSelection();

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
        {users.map((user) => (
          <div key={user.id}>
            <User 
              user={user} 
              isSelected={isUserSelected(user.id)}
              onShowTodos={handleShowTodos}
            />
            {isUserSelected(user.id) && (
              <div className={styles.mobileTodos}>
                <TodosList className={styles.mobileTodosContainer} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UsersList;
