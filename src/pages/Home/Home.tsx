import { useEffect } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { fetchUsers } from '../../services/api';
import { AddUserForm } from '../../components/AddUserForm';
import { DroppableList } from '../../components/DroppableList';
import styles from './Home.module.scss';

export const Home: React.FC = () => {
  const {
    generalUsers,
    selectedUsers,
    isLoading,
    error,
    setGeneralUsers,
    moveToSelected,
    moveToGeneral,
    reorderGeneralUsers,
    reorderSelectedUsers,
    setLoading,
    setError,
  } = useUserStore();

  useEffect(() => {
    const loadUsers = async () => {
      if (generalUsers.length === 0 && selectedUsers.length === 0) {
        setLoading(true);
        setError(null);
        try {
          const users = await fetchUsers();
          setGeneralUsers(users);
        } catch (err) {
          setError(err instanceof Error ? err.message : 'Failed to fetch users');
        } finally {
          setLoading(false);
        }
      }
    };

    loadUsers();
  }, [generalUsers.length, selectedUsers.length, setGeneralUsers, setLoading, setError]);

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <h2>Error loading users</h2>
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className={styles.retryButton}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>
        User Management System
      </h1>

      <AddUserForm />

      {isLoading ? (
        <div className={styles.loadingContainer}>
          <div className={styles.spinner} />
          Loading users...
        </div>
      ) : (
        <div className={styles.listsContainer}>
          <DroppableList
            title="General User List"
            users={generalUsers}
            onDrop={moveToGeneral}
            onReorder={reorderGeneralUsers}
            listType="general"
          />

          <DroppableList
            title="Selected Group"
            users={selectedUsers}
            onDrop={moveToSelected}
            onReorder={reorderSelectedUsers}
            listType="selected"
          />
        </div>
      )}
    </div>
  );
};
