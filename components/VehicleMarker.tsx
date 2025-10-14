import React from 'react';
import { Marker } from 'react-native-maps';
import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Vehicle } from '../../store/vehicleStore';

type VehicleMarkerProps = {
  vehicle: Vehicle;
};

const VehicleMarker = ({ vehicle }: VehicleMarkerProps) => {
  return (
    <Marker
      coordinate={{
        latitude: vehicle.latitude,
        longitude: vehicle.longitude,
      }}
      title={vehicle.publishedLineName ? String(vehicle.publishedLineName) : `Vehicle ID: ${vehicle.id}`}
    >
      {vehicle.type === 'train' ? (
        <MaterialCommunityIcons name="train" size={24} color="purple" />
      ) : (
        <MaterialIcons name="directions-bus" size={24} color="blue" />
      )}
    </Marker>
  );
};

export default VehicleMarker;
