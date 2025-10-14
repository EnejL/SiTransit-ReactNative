import { create } from 'zustand';

// Define the vehicle type based on the expected API response
// This is a placeholder and should be updated with the actual data structure
export type Vehicle = {
  id: string;
  latitude: number;
  longitude: number;
  [key: string]: any; 
};

type VehicleState = {
  vehicles: Vehicle[];
  loading: boolean;
  error: string | null;
  setVehicles: (vehicles: Vehicle[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
};

export const useVehicleStore = create<VehicleState>((set) => ({
  vehicles: [],
  loading: false,
  error: null,
  setVehicles: (vehicles) => set({ vehicles, loading: false, error: null }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
}));
