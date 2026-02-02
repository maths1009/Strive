import React, { useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Polyline, Marker, PROVIDER_DEFAULT, LatLng } from 'react-native-maps';
import type { GpsPoint } from '@/types';
import { COLORS } from '@/constants';

interface Props {
  gpsPoints: GpsPoint[];
  showUserLocation?: boolean;
  interactive?: boolean;
  height?: number;
  strokeWidth?: number;
}

export function ActivityMap({ gpsPoints, showUserLocation = false, interactive = true, height = 300, strokeWidth = 4 }: Props) {
  const mapRef = useRef<MapView>(null);

  const coordinates: LatLng[] = gpsPoints.map(p => ({ latitude: p.latitude, longitude: p.longitude }));

  const getInitialRegion = () => {
    if (coordinates.length === 0) {
      return { latitude: 48.8566, longitude: 2.3522, latitudeDelta: 0.01, longitudeDelta: 0.01 };
    }
    const lats = coordinates.map(c => c.latitude);
    const lngs = coordinates.map(c => c.longitude);
    const midLat = (Math.min(...lats) + Math.max(...lats)) / 2;
    const midLng = (Math.min(...lngs) + Math.max(...lngs)) / 2;
    return {
      latitude: midLat,
      longitude: midLng,
      latitudeDelta: Math.max((Math.max(...lats) - Math.min(...lats)) * 1.3, 0.005),
      longitudeDelta: Math.max((Math.max(...lngs) - Math.min(...lngs)) * 1.3, 0.005),
    };
  };

  useEffect(() => {
    if (mapRef.current && coordinates.length > 1) {
      setTimeout(() => mapRef.current?.fitToCoordinates(coordinates, { edgePadding: { top: 50, right: 50, bottom: 50, left: 50 }, animated: true }), 500);
    }
  }, [gpsPoints.length]);

  return (
    <View style={[styles.container, { height }]}>
      <MapView
        ref={mapRef}
        style={styles.map}
        provider={PROVIDER_DEFAULT}
        initialRegion={getInitialRegion()}
        showsUserLocation={showUserLocation}
        showsMyLocationButton={false}
        showsCompass={false}
        scrollEnabled={interactive}
        zoomEnabled={interactive}
        rotateEnabled={false}
        pitchEnabled={false}
        userInterfaceStyle="light"
      >
        {coordinates.length >= 2 && <Polyline coordinates={coordinates} strokeColor={COLORS.primary} strokeWidth={strokeWidth} lineCap="round" lineJoin="round" />}
        {coordinates[0] && <Marker coordinate={coordinates[0]} title="Départ" pinColor={COLORS.success} />}
        {coordinates.length > 1 && <Marker coordinate={coordinates[coordinates.length - 1]} title="Arrivée" pinColor={COLORS.primary} />}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', borderRadius: 16, overflow: 'hidden' },
  map: { ...StyleSheet.absoluteFillObject },
});
