import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RuleResult, getWayTypeLabel } from '../models/RuleResult';

const GREEN = '#2E7D32';
const RED = '#C62828';
const GREEN_BG = '#E8F5E9';
const RED_BG = '#FFEBEE';

interface Props {
  result: RuleResult;
}

export function StatusCard({ result }: Props) {
  const { allowed, warning, max_speed_kmh, helmet_required, way_type, way_name } = result;
  const color = allowed ? GREEN : RED;
  const bg = allowed ? GREEN_BG : RED_BG;

  return (
    <View style={[styles.card, { backgroundColor: bg, borderColor: color + '66' }]}>
      {/* Ícone + status */}
      <Ionicons
        name={allowed ? 'checkmark-circle' : 'close-circle'}
        size={72}
        color={color}
      />
      <Text style={[styles.statusLabel, { color }]}>
        {allowed ? 'PERMITIDO' : 'PROIBIDO'}
      </Text>
      <Text style={[styles.wayType, { color }]}>
        {getWayTypeLabel(way_type)}
      </Text>
      {way_name ? (
        <Text style={[styles.wayName, { color: color + '99' }]}>{way_name}</Text>
      ) : null}

      {/* Warning */}
      {warning ? (
        <View style={[styles.warningBox, { backgroundColor: color + '1A' }]}>
          <Ionicons name="warning" size={16} color={color} />
          <Text style={[styles.warningText, { color }]}>{warning}</Text>
        </View>
      ) : null}

      {/* Chips de velocidade e capacete (só quando permitido) */}
      {allowed && (
        <View style={styles.chips}>
          <View style={[styles.chip, { backgroundColor: color + '1F' }]}>
            <Ionicons name="speedometer-outline" size={14} color={color} />
            <Text style={[styles.chipText, { color }]}>
              Máx {max_speed_kmh} km/h
            </Text>
          </View>
          {helmet_required && (
            <View style={[styles.chip, { backgroundColor: color + '1F' }]}>
              <Ionicons name="shield-checkmark-outline" size={14} color={color} />
              <Text style={[styles.chipText, { color }]}>Capacete obrigatório</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    borderWidth: 1.5,
    padding: 24,
    alignItems: 'center',
    gap: 8,
  },
  statusLabel: {
    fontSize: 30,
    fontWeight: '900',
    letterSpacing: 2,
  },
  wayType: {
    fontSize: 16,
    fontWeight: '500',
  },
  wayName: {
    fontSize: 13,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
    width: '100%',
  },
  warningText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
    justifyContent: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
