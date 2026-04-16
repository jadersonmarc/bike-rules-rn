import { useState, useCallback } from 'react';
import * as Location from 'expo-location';
import { getRules, RulesError } from '../services/rulesService';
import { RuleResult } from '../models/RuleResult';

type State =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: RuleResult }
  | { status: 'error'; message: string };

export function useRules() {
  const [state, setState] = useState<State>({ status: 'idle' });

  const fetch = useCallback(async () => {
    setState({ status: 'loading' });

    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setState({
          status: 'error',
          message: 'Permissão de localização negada. Habilite nas configurações do app.',
        });
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const data = await getRules(
        location.coords.latitude,
        location.coords.longitude,
      );

      setState({ status: 'success', data });
    } catch (err) {
      const message =
        err instanceof RulesError
          ? err.message
          : 'Erro ao obter localização. Tente novamente.';
      setState({ status: 'error', message });
    }
  }, []);

  return { state, fetch };
}
