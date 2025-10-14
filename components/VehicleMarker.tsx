import React from 'react';
import { Marker } from 'react-native-maps';
import { MaterialIcons } from '@expo/vector-icons';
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
      title={`Vehicle ID: ${vehicle.id}`}
    >
      <MaterialIcons name="directions-bus" size={24} color="blue" />
    </Marker>
  );
};

export default VehicleMarker;
