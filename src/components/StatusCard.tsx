import React from 'react';
import { View, Text } from 'react-native';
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
    <View className="rounded-2xl border-2 p-6 items-center gap-2" style={{ backgroundColor: bg, borderColor: color + '66' }}>
      {/* Ícone + status */}
      <Ionicons
        name={allowed ? 'checkmark-circle' : 'close-circle'}
        size={72}
        color={color}
      />
      <Text className="text-3xl font-black tracking-wider" style={{ color }}>
        {allowed ? 'PERMITIDO' : 'PROIBIDO'}
      </Text>
      <Text className="text-base font-medium" style={{ color }}>
        {getWayTypeLabel(way_type)}
      </Text>
      {way_name ? (
        <Text className="text-sm opacity-60" style={{ color }}>{way_name}</Text>
      ) : null}

      {/* Warning */}
      {warning ? (
        <View className="flex-row items-start gap-2 rounded-lg p-2.5 mt-1 w-full" style={{ backgroundColor: color + '1A' }}>
          <Ionicons name="warning" size={16} color={color} />
          <Text className="flex-1 text-sm font-medium leading-5" style={{ color }}>{warning}</Text>
        </View>
      ) : null}

      {/* Chips de velocidade e capacete (só quando permitido) */}
      {allowed && (
        <View className="flex-row gap-2 mt-2">
          <View className="flex-row items-center gap-1 rounded-full px-3 py-1" style={{ backgroundColor: color + '1F' }}>
            <Ionicons name="speedometer-outline" size={14} color={color} />
            <Text className="text-sm font-medium" style={{ color }}>
              Máx {max_speed_kmh} km/h
            </Text>
          </View>
          {helmet_required && (
            <View className="flex-row items-center gap-1 rounded-full px-3 py-1" style={{ backgroundColor: color + '1F' }}>
              <Ionicons name="shield-checkmark-outline" size={14} color={color} />
              <Text className="text-sm font-medium" style={{ color }}>Capacete obrigatório</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
}
