import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useVehicleStore } from '../store/vehicleStore';
import type { Vehicle } from '../store/vehicleStore';
import { getAccessToken, fetchSiriVehicleMonitoring } from '../services/api';

export const REFETCH_INTERVAL = 120000; // 120 seconds

export const useVehicleData = () => {
  const { accessToken } = useAuthStore();
  const { setVehicles, setLoading, setError } = useVehicleStore();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Try to get a token if we don't have one, but don't fail if it doesn't work
        let token = accessToken;
        if (!token) {
          try {
            token = await getAccessToken();
          } catch (error) {
            console.log('[useVehicleData] Could not get access token, will try with Basic auth');
          }
        }

        // Fetch regardless of token status - API interceptor will add auth
        const siri = await fetchSiriVehicleMonitoring();
          // Attempt to map SIRI response to Vehicle[]
          // Path example: ServiceDelivery.VehicleMonitoringDelivery.VehicleActivity[]
          const delivery = siri?.ServiceDelivery || siri?.['siri:ServiceDelivery'] || siri;
          const vm = delivery?.VehicleMonitoringDelivery || delivery?.['siri:VehicleMonitoringDelivery'];
          const activities = vm?.VehicleActivity || vm?.['siri:VehicleActivity'] || [];
          const arr = Array.isArray(activities) ? activities : [activities].filter(Boolean);

          // Debug: sample a few PublishedLineName values safely to verify structure
          // try {
          //   const samplePublishedLineNames = arr.slice(0, 3).map((a: any, i: number) => {
          //     const mvj = a?.MonitoredVehicleJourney || a?.['siri:MonitoredVehicleJourney'] || {};
          //     const publishedLineName = mvj?.PublishedLineName || mvj?.['siri:PublishedLineName'] || mvj?.LineRef || mvj?.['siri:LineRef'];
          //     return publishedLineName ?? `(no PublishedLineName #${i})`;
          //   });
          //   console.log('[SiTransit] Sample PublishedLineName:', samplePublishedLineNames);
          // } catch {}

          const vehicles = arr.map((a: any, idx: number) => {
            const mvj = a?.MonitoredVehicleJourney || a?.['siri:MonitoredVehicleJourney'] || {};
            const publishedLineName = mvj?.PublishedLineName || mvj?.['siri:PublishedLineName'] || mvj?.LineRef || mvj?.['siri:LineRef'];
            const loc = mvj?.VehicleLocation || mvj?.['siri:VehicleLocation'] || {};
            const latitude = parseFloat(loc?.Latitude || loc?.['siri:Latitude']);
            const longitude = parseFloat(loc?.Longitude || loc?.['siri:Longitude']);
            const modeRaw = mvj?.VehicleMode || mvj?.['siri:VehicleMode'];
            const mode = typeof modeRaw === 'string' ? modeRaw.toLowerCase() : undefined;
            const type: Vehicle['type'] = mode === 'bus' || mode === 'train' ? (mode as Vehicle['type']) : undefined;
            // Debug: log PublishedLineName per item (id + name)
            const vehicleId = mvj?.VehicleRef || mvj?.['siri:VehicleRef'] || idx;
            // console.log('[SiTransit] PublishedLineName:', publishedLineName, 'id:', vehicleId);
            return {
              id: String(mvj?.VehicleRef || mvj?.['siri:VehicleRef'] || idx),
              latitude,
              longitude,
              type,
              publishedLineName: typeof publishedLineName === 'string' ? publishedLineName : undefined,
              raw: a,
            };
          }).filter((v: any) => Number.isFinite(v.latitude) && Number.isFinite(v.longitude));

        setVehicles(vehicles);
        // mark last updated time
        useVehicleStore.getState().setLastUpdated(Date.now());
      } catch (error) {
        setError('Failed to fetch vehicle data.');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    // initial fetch
    fetchData();

    const intervalId = setInterval(() => {
      fetchData();
    }, REFETCH_INTERVAL);

    return () => {
      clearInterval(intervalId);
    };
  }, [accessToken, setVehicles, setLoading, setError]);
};
