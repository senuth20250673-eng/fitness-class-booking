import { create } from 'zustand';
import { getAllClasses } from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassState {
    // State
    classes: FitnessClass[];
    isLoading: boolean;
    error: string | null;
    hasLoaded: boolean;

    //Actions
    loadClasses: () => Promise<void>;
}

export const useClassStore = create<ClassState>()((set, get) => ({
    classes: [],
    isLoading: false,
    error: null,
    hasLoaded: false,

    loadClasses: async () => {
        //Don't start a second request if one is already running.
        if (get().isLoading) return;

        set({ isLoading: true, error:null });

        try {
            const data = await getAllClasses();
            set({ classes: data, hasLoaded: true });
        } catch (err: unknown) {
            set({ error: err instanceof Error ? err.message : 'Something went wrong.' });
        } finally {
            set({ isLoading: false});
        }
    },
}));