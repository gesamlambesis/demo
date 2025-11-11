import { useNavigate } from 'react-router-dom';
import { User } from '../../types/user';
import styles from './UserCard.module.scss';

interface UserCardProps {
  user: User;
  draggable?: boolean;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
}

export const UserCard: React.FC<UserCardProps> = ({
  user,
  draggable = false,
  onDragStart,
  onDragEnd,
}) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/user/${user.id}`);
  };

  return (
    <div
      draggable={draggable}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={handleClick}
      className={`${styles.card} ${draggable ? styles.draggable : ''}`}
    >
      <img
        src={user.picture}
        alt={user.name}
        className={styles.avatar}
      />
      <div className={styles.info}>
        <h3 className={styles.name}>{user.name}</h3>
        <p className={styles.email}>{user.email}</p>
        <p className={styles.location}>
          {user.location.city}, {user.location.country}
        </p>
      </div>
    </div>
  );
};
