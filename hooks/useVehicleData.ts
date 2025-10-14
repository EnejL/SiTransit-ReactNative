import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useVehicleStore } from '../store/vehicleStore';
import { getAccessToken, fetchSiriVehicleMonitoring } from '../services/api';

const REFETCH_INTERVAL = 30000; // 30 seconds

export const useVehicleData = () => {
  const { accessToken } = useAuthStore();
  const { setVehicles, setLoading, setError } = useVehicleStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let token = accessToken;
        if (!token) {
          token = await getAccessToken();
        }

        if (token) {
          const siri = await fetchSiriVehicleMonitoring();
          // Attempt to map SIRI response to Vehicle[]
          // Path example: ServiceDelivery.VehicleMonitoringDelivery.VehicleActivity[]
          const delivery = siri?.ServiceDelivery || siri?.['siri:ServiceDelivery'] || siri;
          const vm = delivery?.VehicleMonitoringDelivery || delivery?.['siri:VehicleMonitoringDelivery'];
          const activities = vm?.VehicleActivity || vm?.['siri:VehicleActivity'] || [];
          const arr = Array.isArray(activities) ? activities : [activities].filter(Boolean);
          const vehicles = arr.map((a: any, idx: number) => {
            const mvj = a?.MonitoredVehicleJourney || a?.['siri:MonitoredVehicleJourney'] || {};
            const loc = mvj?.VehicleLocation || mvj?.['siri:VehicleLocation'] || {};
            const latitude = parseFloat(loc?.Latitude || loc?.['siri:Latitude']);
            const longitude = parseFloat(loc?.Longitude || loc?.['siri:Longitude']);
            return {
              id: String(mvj?.VehicleRef || mvj?.['siri:VehicleRef'] || idx),
              latitude,
              longitude,
              raw: a,
            };
          }).filter((v: any) => Number.isFinite(v.latitude) && Number.isFinite(v.longitude));

          setVehicles(vehicles);
        }
      } catch (error) {
        setError('Failed to fetch vehicle data.');
        console.error(error);
      }
    };

    fetchData();
    const intervalId = setInterval(fetchData, REFETCH_INTERVAL);
    return () => clearInterval(intervalId);
  }, [accessToken, setVehicles, setLoading, setError]);
};
