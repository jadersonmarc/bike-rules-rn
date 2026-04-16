import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';

const GREEN = '#2E7D32';
const RED = '#C62828';

interface Props {
  lat?: number;
  lng?: number;
  allowed: boolean;
}

export function MapPlaceholder({ lat, lng, allowed }: Props) {
  const pulse = useRef(new Animated.Value(0.5)).current;
  const color = allowed ? GREEN : RED;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0.5,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [pulse]);

  return (
    <View style={styles.container}>
      {/* Grid de fundo */}
      <View style={styles.grid} pointerEvents="none">
        {Array.from({ length: 10 }).map((_, i) => (
          <View key={`h${i}`} style={[styles.gridLine, styles.horizontal, { top: `${i * 11}%` }]} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <View key={`v${i}`} style={[styles.gridLine, styles.vertical, { left: `${i * 14}%` }]} />
        ))}
      </View>

      {/* Ponto pulsante central */}
      <View style={styles.center}>
        <Animated.View
          style={[
            styles.pulseRing,
            {
              backgroundColor: color + '33',
              transform: [{ scale: pulse }],
            },
          ]}
        />
        <View style={[styles.dot, { backgroundColor: color }]} />
      </View>

      {/* Coordenadas */}
      {lat != null && lng != null && (
        <View style={styles.coords}>
          <Text style={styles.coordsText}>
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </Text>
        </View>
      )}

      {/* Badge */}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Mapa em breve</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8EAF0',
    borderRadius: 16,
    overflow: 'hidden',
  },
  grid: {
    ...StyleSheet.absoluteFillObject,
  },
  gridLine: {
    position: 'absolute',
    backgroundColor: '#CDD0DA',
  },
  horizontal: {
    left: 0,
    right: 0,
    height: 0.5,
  },
  vertical: {
    top: 0,
    bottom: 0,
    width: 0.5,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  coords: {
    position: 'absolute',
    bottom: 12,
    alignSelf: 'center',
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },
  coordsText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#424242',
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
  },
});
