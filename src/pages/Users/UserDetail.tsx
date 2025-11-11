import { useParams, useNavigate } from 'react-router-dom';
import { useUserStore } from '../../store/useUserStore';
import styles from './UserDetail.module.scss';

export const UserDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { generalUsers, selectedUsers } = useUserStore();

  const user = [...generalUsers, ...selectedUsers].find((u) => u.id === id);

  if (!user) {
    return (
      <div className={styles.container}>
        <button
          onClick={() => navigate('/')}
          className={styles.backButton}
        >
          Back to Home
        </button>
        <div className={styles.notFound}>
          <h2>User not found</h2>
          <p>The user you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <button
        onClick={() => navigate('/')}
        className={styles.backButton}
      >
        Back to Home
      </button>

      <div className={styles.card}>
        <div className={styles.header}>
          <img
            src={user.picture}
            alt={user.name}
            className={styles.avatar}
          />
          <h1 className={styles.name}>{user.name}</h1>
          <p className={styles.email}>{user.email}</p>
        </div>

        <div className={styles.detailsGrid}>
          <div className={styles.detailItem}>
            <h3>Gender</h3>
            <p>{user.gender}</p>
          </div>

          <div className={styles.detailItem}>
            <h3>City</h3>
            <p className={styles.normal}>{user.location.city}</p>
          </div>

          <div className={styles.detailItem}>
            <h3>State</h3>
            <p className={styles.normal}>{user.location.state || 'N/A'}</p>
          </div>

          <div className={styles.detailItem}>
            <h3>Country</h3>
            <p className={styles.normal}>{user.location.country}</p>
          </div>

          {user.phone && (
            <div className={styles.detailItem}>
              <h3>Phone</h3>
              <p className={styles.normal}>{user.phone}</p>
            </div>
          )}

          {user.cell && (
            <div className={styles.detailItem}>
              <h3>Cell</h3>
              <p className={styles.normal}>{user.cell}</p>
            </div>
          )}

          {user.dob && (
            <div className={styles.detailItem}>
              <h3>Age</h3>
              <p className={styles.normal}>{user.dob.age} years old</p>
            </div>
          )}

          {user.nat && (
            <div className={styles.detailItem}>
              <h3>Nationality</h3>
              <p>{user.nat}</p>
            </div>
          )}
        </div>

        {user.registered && (
          <div className={styles.registrationSection}>
            <h3>Registration Date</h3>
            <p>
              {new Date(user.registered.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
