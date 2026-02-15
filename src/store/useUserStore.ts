import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: string;
}

interface UserState {
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;
  logout: () => void;
}

// Initial default data (so the app isn't empty on first load)
const INITIAL_USER = {
  name: "Zongbin",
  email: "nzb329@163.com",
  avatar: "https://avatars.githubusercontent.com/u/36880479?v=4",
  role: "Administrator",
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: INITIAL_USER, // Set initial state
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),
    }),
    {
      name: "materio-user-session", // unique name in storage
      storage: createJSONStorage(() => sessionStorage), // Use Session Storage
    }
  )
);