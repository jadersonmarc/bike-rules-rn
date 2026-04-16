# bike-rules-rn

Frontend React Native (Expo) para o app de regulamentação de bikes elétricas no Rio de Janeiro.
Consome a API do projeto `bike-rules` (backend Go).

## Estrutura

```
src/
├── models/RuleResult.ts         # tipos + mapeamento do JSON do backend
├── services/rulesService.ts     # fetch para o backend Go
├── hooks/useRules.ts            # GPS + consulta, estado da tela
├── components/
│   ├── StatusCard.tsx           # card verde/vermelho com velocidade e capacete
│   ├── RulesSheet.tsx           # bottom sheet com regras detalhadas
│   └── MapPlaceholder.tsx       # ponto pulsante animado (substituir por mapa real)
└── screens/HomeScreen.tsx       # orquestra tudo
```

## Rodando

### 1. Dependências

```bash
npm install
```

### 2. Backend Go

Na pasta `bike-rules/`:
```bash
go run ./cmd/api
```

### 3. App

```bash
npx expo start
```

Escaneie o QR code com o **Expo Go** (iOS/Android) para rodar no celular.

---

## Configuração de URL do backend

Em `src/services/rulesService.ts`:

```ts
// Emulador Android
const BASE_URL = 'http://10.0.2.2:8080';

// Dispositivo físico (troque pelo IP da sua máquina)
const BASE_URL = 'http://192.168.1.100:8080';

// Produção
const BASE_URL = 'https://api.bikerules.app';
```

---

## Adicionando o mapa real

Quando tiver chave do Google Maps ou quiser usar o Mapbox:

```bash
npm install react-native-maps
```

Substitua `<MapPlaceholder>` em `HomeScreen.tsx` por:

```tsx
import MapView, { Marker } from 'react-native-maps';

<MapView
  style={{ flex: 1 }}
  initialRegion={{
    latitude: result.location.lat,
    longitude: result.location.lng,
    latitudeDelta: 0.002,
    longitudeDelta: 0.002,
  }}
  showsUserLocation
>
  <Marker
    coordinate={{ latitude: result.location.lat, longitude: result.location.lng }}
    pinColor={result.allowed ? 'green' : 'red'}
  />
</MapView>
```

---

## Próximos passos

- [ ] Trocar MapPlaceholder por react-native-maps
- [ ] Atualização automática de posição (watchPositionAsync)
- [ ] Notificação quando entrar em área proibida
- [ ] Tela "Sobre o decreto" com o texto completo
- [ ] Modo offline com AsyncStorage
