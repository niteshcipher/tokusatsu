import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Helper to get today's date string (YYYY-MM-DD)
const getTodayDateString = () => new Date().toISOString().split('T')[0];

export interface Item {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string; // date the task belongs to
}

interface AppState {
  tasks: Item[];
  goals: Item[];

  // Theme
  backgroundImage: string | null;

  // Task Actions
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  clearCompletedTasks: () => void;

  // 🆕 NEW
  relistTask: (id: string) => void;
  getPendingFromPreviousDays: () => Item[];

  // Goal Actions
  addGoal: (text: string) => void;
  toggleGoal: (id: string) => void;
  deleteGoal: (id: string) => void;

  // Theme Action
  setBackgroundImage: (uri: string | null) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      tasks: [],
      goals: [],
      backgroundImage: null,

      // --- THEME ---
      setBackgroundImage: (uri) => set({ backgroundImage: uri }),

      // --- TASK LOGIC ---
      addTask: (text) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: Date.now().toString(),
              text,
              completed: false,
              createdAt: getTodayDateString(),
            },
          ],
        })),

      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t
          ),
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),

      clearCompletedTasks: () =>
        set((state) => ({
          tasks: state.tasks.filter((t) => !t.completed),
        })),

      // 🆕 RELIST TASK (bring old task to today)
      relistTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id
              ? {
                  ...t,
                  createdAt: getTodayDateString(),
                  completed: false,
                }
              : t
          ),
        })),

      // 🆕 GET ALL UNDONE TASKS FROM PREVIOUS DAYS
      getPendingFromPreviousDays: () => {
        const today = getTodayDateString();
        return get().tasks.filter(
          (t) => !t.completed && t.createdAt !== today
        );
      },

      // --- GOALS ---
      addGoal: (text) =>
        set((state) => ({
          goals: [
            ...state.goals,
            {
              id: Date.now().toString(),
              text,
              completed: false,
              createdAt: getTodayDateString(),
            },
          ],
        })),

      toggleGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, completed: !g.completed } : g
          ),
        })),

      deleteGoal: (id) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== id),
        })),
    }),
    {
      name: 'tokusatsu-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
