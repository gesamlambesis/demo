import { useState } from 'react';
import { User } from '../../types/user';
import { UserCard } from '../UserCard';
import styles from './DroppableList.module.scss';

interface DroppableListProps {
  title: string;
  users: User[];
  onDrop: (userId: string) => void;
  onReorder: (startIndex: number, endIndex: number) => void;
  listType: 'general' | 'selected';
}

export const DroppableList: React.FC<DroppableListProps> = ({
  title,
  users,
  onDrop,
  onReorder,
  listType,
}) => {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [draggedOverIndex, setDraggedOverIndex] = useState<number | null>(null);

  const handleDragStart = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('userId', users[index].id);
    e.dataTransfer.setData('sourceList', listType);
  };

  const handleDragOver = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDraggedOverIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDraggedOverIndex(null);
  };

  const handleDrop = (index: number) => (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const userId = e.dataTransfer.getData('userId');
    const sourceList = e.dataTransfer.getData('sourceList');

    if (sourceList !== listType) {
      onDrop(userId);
    }

    else if (draggedIndex !== null && draggedIndex !== index) {
      onReorder(draggedIndex, index);
    }

    setDraggedIndex(null);
    setDraggedOverIndex(null);
  };

  const handleContainerDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleContainerDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const userId = e.dataTransfer.getData('userId');
    const sourceList = e.dataTransfer.getData('sourceList');

    if (sourceList !== listType) {
      onDrop(userId);
    }

    setDraggedIndex(null);
    setDraggedOverIndex(null);
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>
        {title} ({users.length})
      </h2>
      <div
        onDragOver={handleContainerDragOver}
        onDrop={handleContainerDrop}
        className={styles.listArea}
      >
        {users.length === 0 ? (
          <p className={styles.emptyState}>
            Drag users here
          </p>
        ) : (
          users.map((user, index) => (
            <div
              key={user.id}
              onDragOver={handleDragOver(index)}
              onDrop={handleDrop(index)}
              className={`${styles.itemWrapper} ${
                draggedIndex === index ? styles.dragging : ''
              } ${
                draggedOverIndex === index && draggedIndex !== index
                  ? styles.dragOver
                  : ''
              }`}
            >
              <UserCard
                user={user}
                draggable
                onDragStart={handleDragStart(index)}
                onDragEnd={handleDragEnd}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};
