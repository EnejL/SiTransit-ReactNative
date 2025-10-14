import React, { useRef, useState } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, TouchableOpacity, Platform } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Region } from 'react-native-maps';
import { useVehicleData } from '../../hooks/useVehicleData';
import { useVehicleStore } from '../../store/vehicleStore';
import VehicleMarker from '../../components/VehicleMarker';
import { MaterialIcons } from '@expo/vector-icons';
import { t } from '../../utils/i18n';

const MapScreen = () => {
  useVehicleData(); // Hook to fetch and update vehicle data
  const { vehicles, loading, error } = useVehicleStore();
  const mapRef = useRef<MapView>(null);

  const sloveniaRegion: Region = {
    latitude: 46.119944,
    longitude: 14.815333,
    latitudeDelta: 2.5,
    longitudeDelta: 2.5,
  };

  const [region, setRegion] = useState<Region>(sloveniaRegion);

  const recenterMap = () => {
    mapRef.current?.animateToRegion(sloveniaRegion, 300);
  };

  const zoomIn = () => {
    if (!region) return;
    const next: Region = {
      ...region,
      latitudeDelta: region.latitudeDelta / 2,
      longitudeDelta: region.longitudeDelta / 2,
    };
    mapRef.current?.animateToRegion(next, 200);
  };

  const zoomOut = () => {
    if (!region) return;
    const next: Region = {
      ...region,
      latitudeDelta: region.latitudeDelta * 2,
      longitudeDelta: region.longitudeDelta * 2,
    };
    mapRef.current?.animateToRegion(next, 200);
  };

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
        initialRegion={sloveniaRegion}
        onRegionChangeComplete={setRegion}
      >
        {vehicles.map((vehicle, idx) => (
          <VehicleMarker key={`${vehicle.id}-${idx}`} vehicle={vehicle} />
        ))}
      </MapView>
      {loading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      )}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
      <TouchableOpacity style={styles.recenterButton} onPress={recenterMap}>
        <MaterialIcons name="my-location" size={24} color="black" />
      </TouchableOpacity>
      <View style={styles.zoomControlsContainer}>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomIn}>
          <MaterialIcons name="add" size={24} color="#000" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.zoomButton} onPress={zoomOut}>
          <MaterialIcons name="remove" size={24} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  errorContainer: {
    position: 'absolute',
    top: 40,
    left: 20,
    right: 20,
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
  },
  errorText: {
    color: 'white',
    textAlign: 'center',
  },
  recenterButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 30,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  zoomControlsContainer: {
    position: 'absolute',
    left: 20,
    top: 40,
  },
  zoomButton: {
    backgroundColor: 'white',
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
});

export default MapScreen;
