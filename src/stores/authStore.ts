import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { generateId, simpleHash } from "@/utils";
import type { User } from "@/types";

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  setLoaded: () => void;
  login: (
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  register: (
    name: string,
    email: string,
    password: string,
  ) => { success: boolean; error?: string };
  logout: () => void;
  updateProfile: (updates: {
    name?: string;
    email?: string;
    avatarUri?: string;
  }) => { success: boolean; error?: string };
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      isLoading: true,

      setLoaded: () => set({ isLoading: false }),

      login: (email, password) => {
        const { user } = get();

        if (!user) {
          return {
            success: false,
            error: "Aucun compte trouvé. Veuillez vous inscrire.",
          };
        }

        if (
          user.email !== email.trim().toLowerCase() ||
          user.passwordHash !== simpleHash(password)
        ) {
          return { success: false, error: "Email ou mot de passe incorrect" };
        }

        set({ isAuthenticated: true });
        return { success: true };
      },

      register: (name, email, password) => {
        if (!name.trim()) return { success: false, error: "Le nom est requis" };
        if (!email.includes("@"))
          return { success: false, error: "Email invalide" };
        if (password.length < 4)
          return {
            success: false,
            error: "Mot de passe trop court (min 4 caractères)",
          };

        const newUser: User = {
          id: generateId(),
          name: name.trim(),
          email: email.trim().toLowerCase(),
          passwordHash: simpleHash(password),
          createdAt: Date.now(),
        };

        set({ user: newUser, isAuthenticated: true });
        return { success: true };
      },

      logout: () => set({ isAuthenticated: false }),

      updateProfile: (updates) => {
        const { user } = get();
        if (!user) return { success: false, error: "Non connecté" };

        const updatedUser = { ...user };

        if (updates.name !== undefined) {
          if (!updates.name.trim())
            return { success: false, error: "Le nom est requis" };
          updatedUser.name = updates.name.trim();
        }

        if (updates.email !== undefined) {
          if (!updates.email.includes("@"))
            return { success: false, error: "Email invalide" };
          updatedUser.email = updates.email.trim().toLowerCase();
        }

        if (updates.avatarUri !== undefined) {
          updatedUser.avatarUri = updates.avatarUri;
        }

        set({ user: updatedUser });
        return { success: true };
      },
    }),
    {
      name: "strive-auth",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        user: state.user,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.isLoading = false;
      },
    },
  ),
);
