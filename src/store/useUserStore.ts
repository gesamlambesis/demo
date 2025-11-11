import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User } from '../types/user';

interface UserStore {
  generalUsers: User[];
  selectedUsers: User[];
  isLoading: boolean;
  error: string | null;

  setGeneralUsers: (users: User[]) => void;
  addUser: (user: User) => void;
  moveToSelected: (userId: string) => void;
  moveToGeneral: (userId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  reorderGeneralUsers: (startIndex: number, endIndex: number) => void;
  reorderSelectedUsers: (startIndex: number, endIndex: number) => void;
}

const reorder = <T,>(list: T[], startIndex: number, endIndex: number): T[] => {
  const result = Array.from(list);
  const [removed] = result.splice(startIndex, 1);
  result.splice(endIndex, 0, removed);
  return result;
};

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      generalUsers: [],
      selectedUsers: [],
      isLoading: false,
      error: null,

      setGeneralUsers: (users) =>
        set({ generalUsers: users }),

      addUser: (user) =>
        set((state) => ({
          generalUsers: [...state.generalUsers, user],
        })),

      moveToSelected: (userId) =>
        set((state) => {
          const user = state.generalUsers.find((u) => u.id === userId);
          if (!user) return state;

          return {
            generalUsers: state.generalUsers.filter((u) => u.id !== userId),
            selectedUsers: [...state.selectedUsers, user],
          };
        }),

      moveToGeneral: (userId) =>
        set((state) => {
          const user = state.selectedUsers.find((u) => u.id === userId);
          if (!user) return state;

          return {
            selectedUsers: state.selectedUsers.filter((u) => u.id !== userId),
            generalUsers: [...state.generalUsers, user],
          };
        }),

      setLoading: (loading) =>
        set({ isLoading: loading }),

      setError: (error) =>
        set({ error }),

      reorderGeneralUsers: (startIndex, endIndex) =>
        set((state) => ({
          generalUsers: reorder(state.generalUsers, startIndex, endIndex),
        })),

      reorderSelectedUsers: (startIndex, endIndex) =>
        set((state) => ({
          selectedUsers: reorder(state.selectedUsers, startIndex, endIndex),
        })),
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        generalUsers: state.generalUsers,
        selectedUsers: state.selectedUsers,
      }),
    }
  )
);
