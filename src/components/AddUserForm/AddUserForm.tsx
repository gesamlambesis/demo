import { useState, FormEvent } from 'react';
import { useUserStore } from '../../store/useUserStore';
import { User, NewUserForm } from '../../types/user';
import styles from './AddUserForm.module.scss';

export const AddUserForm: React.FC = () => {
  const addUser = useUserStore((state) => state.addUser);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState<NewUserForm>({
    name: '',
    email: '',
    picture: '',
    gender: 'male',
    city: '',
    state: '',
    country: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.city || !formData.country) {
      alert('Please fill in all required fields (Name, Email, City, Country)');
      return;
    }

    const newUser: User = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: formData.name,
      email: formData.email,
      picture: formData.picture || 'https://via.placeholder.com/150',
      gender: formData.gender,
      location: {
        city: formData.city,
        state: formData.state,
        country: formData.country,
      },
    };

    addUser(newUser);

    // Reset form
    setFormData({
      name: '',
      email: '',
      picture: '',
      gender: 'male',
      city: '',
      state: '',
      country: '',
    });

    setIsOpen(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className={styles.container}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={styles.toggleButton}
      >
        {isOpen ? 'Close Form' : '+ Add New User'}
      </button>

      {isOpen && (
        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label>Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label>Picture URL</label>
              <input
                type="url"
                name="picture"
                value={formData.picture}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className={styles.formGroup}>
              <label>City *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>State</label>
              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
              />
            </div>

            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
              <label>Country *</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <button type="submit" className={styles.submitButton}>
            Add User
          </button>
        </form>
      )}
    </div>
  );
};
