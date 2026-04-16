import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRules } from '../hooks/useRules';
import { StatusCard } from '../components/StatusCard';
import { RulesSheet } from '../components/RulesSheet';
import { MapPlaceholder } from '../components/MapPlaceholder';

const GREEN = '#1B5E20';

export function HomeScreen() {
  const { state, fetch } = useRules();
  const [sheetVisible, setSheetVisible] = useState(false);

  // Busca automática ao montar
  useEffect(() => {
    fetch();
  }, []);

  const result = state.status === 'success' ? state.data : null;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLogo}>
          <View style={styles.logoIcon}>
            <Ionicons name="bicycle" size={18} color="#fff" />
          </View>
          <View>
            <Text style={styles.logoTitle}>Bike Legal RJ</Text>
            <Text style={styles.logoSub}>Decreto Municipal 01/04/2026</Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={fetch}
          disabled={state.status === 'loading'}
          hitSlop={8}
        >
          <Ionicons
            name="refresh"
            size={22}
            color={state.status === 'loading' ? '#ccc' : GREEN}
          />
        </TouchableOpacity>
      </View>

      {/* Conteúdo */}
      {state.status === 'idle' || state.status === 'loading' ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={GREEN} />
          <Text style={styles.loadingText}>Obtendo sua localização...</Text>
        </View>
      ) : state.status === 'error' ? (
        <View style={styles.centered}>
          <Ionicons name="location-outline" size={64} color="#ccc" />
          <Text style={styles.errorText}>{state.message}</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={fetch}>
            <Ionicons name="refresh" size={16} color="#fff" />
            <Text style={styles.retryText}>Tentar novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={styles.scroll}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={false}
                onRefresh={fetch}
                tintColor={GREEN}
              />
            }
          >
            {/* Mapa */}
            <View style={styles.mapContainer}>
              <MapPlaceholder
                lat={result!.location.lat}
                lng={result!.location.lng}
                allowed={result!.allowed}
              />
            </View>

            {/* Card de status */}
            <StatusCard result={result!} />

            {/* Botão de regras completas */}
            <TouchableOpacity
              style={styles.rulesBtn}
              onPress={() => setSheetVisible(true)}
            >
              <Ionicons name="document-text-outline" size={18} color={GREEN} />
              <Text style={styles.rulesBtnText}>Ver regras completas</Text>
            </TouchableOpacity>

            {/* Rodapé legal */}
            <Text style={styles.legalFooter}>
              Informações baseadas no {result!.legal_ref}.{'\n'}
              Sempre verifique a sinalização local.
            </Text>
          </ScrollView>

          <RulesSheet
            result={result!}
            visible={sheetVisible}
            onClose={() => setSheetVisible(false)}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  headerLogo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    width: 34,
    height: 34,
    backgroundColor: GREEN,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: GREEN,
  },
  logoSub: {
    fontSize: 10,
    color: '#999',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 16,
  },
  loadingText: {
    color: '#888',
    fontSize: 15,
  },
  errorText: {
    color: '#888',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
  },
  retryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: GREEN,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  retryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  scroll: {
    padding: 16,
    gap: 12,
  },
  mapContainer: {
    height: 220,
    borderRadius: 16,
    overflow: 'hidden',
  },
  rulesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: GREEN,
    borderRadius: 12,
    paddingVertical: 14,
    backgroundColor: '#fff',
  },
  rulesBtnText: {
    color: GREEN,
    fontWeight: '600',
    fontSize: 15,
  },
  legalFooter: {
    fontSize: 11,
    color: '#aaa',
    textAlign: 'center',
    lineHeight: 18,
    marginTop: 4,
    marginBottom: 16,
  },
});
