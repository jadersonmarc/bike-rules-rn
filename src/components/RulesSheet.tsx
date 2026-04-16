import React from 'react';
import {
  View,
  Text,
  Modal,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { RuleResult } from '../models/RuleResult';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const GREEN = '#2E7D32';
const RED = '#C62828';

interface Props {
  result: RuleResult;
  visible: boolean;
  onClose: () => void;
}

export function RulesSheet({ result, visible, onClose }: Props) {
  const color = result.allowed ? GREEN : RED;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Backdrop */}
      <TouchableOpacity
        style={styles.backdrop}
        activeOpacity={1}
        onPress={onClose}
      />

      <View style={styles.sheet}>
        {/* Handle */}
        <View style={styles.handle} />

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Ionicons name="document-text-outline" size={20} color="#333" />
            <Text style={styles.headerTitle}>Regras aplicáveis</Text>
          </View>
          <TouchableOpacity onPress={onClose} hitSlop={8}>
            <Ionicons name="close" size={22} color="#888" />
          </TouchableOpacity>
        </View>

        <Text style={styles.legalRef}>{result.legal_ref}</Text>

        <View style={styles.divider} />

        {/* Lista de regras */}
        <ScrollView
          contentContainerStyle={styles.rulesList}
          showsVerticalScrollIndicator={false}
        >
          {result.rules.map((rule, i) => (
            <View key={i} style={styles.ruleItem}>
              <View style={[styles.ruleIndex, { backgroundColor: color }]}>
                <Text style={styles.ruleIndexText}>{i + 1}</Text>
              </View>
              <Text style={styles.ruleText}>{rule}</Text>
            </View>
          ))}

          <View style={styles.footer}>
            <Ionicons name="information-circle-outline" size={14} color="#999" />
            <Text style={styles.footerText}>
              Sempre verifique a sinalização local, que prevalece sobre as regras gerais.
            </Text>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  sheet: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: SCREEN_HEIGHT * 0.75,
    paddingBottom: 32,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: '#DDD',
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    marginBottom: 4,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  legalRef: {
    fontSize: 12,
    color: '#999',
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 4,
  },
  rulesList: {
    padding: 24,
    gap: 14,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  ruleIndex: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    flexShrink: 0,
  },
  ruleIndexText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
  ruleText: {
    flex: 1,
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    alignItems: 'flex-start',
  },
  footerText: {
    flex: 1,
    fontSize: 12,
    color: '#999',
    lineHeight: 18,
  },
});
