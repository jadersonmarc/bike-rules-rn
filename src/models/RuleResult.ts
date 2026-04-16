export interface RuleResult {
  location: { lat: number; lng: number };
  way_type: string;
  way_name?: string;
  allowed: boolean;
  max_speed_kmh: number;
  helmet_required: boolean;
  rules: string[];
  warning?: string;
  legal_ref: string;
}

export const WAY_TYPE_LABELS: Record<string, string> = {
  cycleway: 'Ciclovia',
  cycleway_shared: 'Ciclorrota',
  footway: 'Calçada',
  pedestrian: 'Área de Pedestres',
  residential: 'Via Residencial',
  living_street: 'Via de Convivência',
  tertiary: 'Via Local',
  tertiary_link: 'Acesso Local',
  secondary: 'Via Secundária',
  secondary_link: 'Acesso Secundário',
  primary: 'Via Primária',
  primary_link: 'Acesso Principal',
  trunk: 'Via Expressa',
  motorway: 'Rodovia',
  service: 'Via de Serviço',
  path: 'Caminho',
};

export function getWayTypeLabel(wayType: string): string {
  return WAY_TYPE_LABELS[wayType] ?? wayType;
}
