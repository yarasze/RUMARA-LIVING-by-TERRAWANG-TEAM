export type TabId =
  | 'beranda'
  | 'monitor'
  | 'peta'
  | 'kualitas'
  | 'pipa'
  | 'otomasi'
  | 'denah'
  | 'notifikasi';

export type AuthViewMode = 'login' | 'register';

export interface UserProfile {
  name: string;
  shortName: string;
  role: string;
  isGuest: boolean;
  esp32NodeId: string;
}

export type SensorId = 'S01' | 'S02' | 'S03' | 'S04' | 'S05';

export type SimulationScenario = 'leak' | 'warning' | 'normal' | 'disconnect';

export interface PipeSensorNode {
  id: SensorId;
  title: string;
  shortLabel: string;
  status: string;
  severity: 'critical' | 'warning' | 'normal' | 'standby';
  location: string;
  floor: 1 | 2;
  pressure: string;
  pressureSub: string;
  flow: string;
  flowSub: string;
  water: string;
  waterSub: string;
  solenoid: string;
  iconName: string;
}

export interface RelayDevice {
  id: string;
  code: string;
  name: string;
  roomId: string;
  watts: number;
  detail: string;
  isOn: boolean;
  isAutoLdr?: boolean;
  iconName: string;
}

export interface DoorLockState {
  id: 'main' | 'back';
  name: string;
  subtitle: string;
  locked: boolean;
  unlockCountdown: number;
}

export interface AutomationSchedule {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentType: 'primary' | 'secondary';
  active: boolean;
}

export type SmartScenarioId = 'home' | 'sleep' | 'away' | 'emergency';

export interface MqttLogEntry {
  id: string;
  time: string;
  title: string;
  trigger: string;
  tone: 'error' | 'primary' | 'tertiary' | 'neutral';
}

export interface NotificationItem {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  group: 'urgent' | 'earlier' | 'yesterday';
  badgeLabel: string;
  secondaryBadge?: string;
  timeLabel: string;
  sensorLabel: string;
  sensorIcon: string;
  sensorHighlight: string;
  title: string;
  titleIcon?: string;
  description: string;
  read: boolean;
  dismissed: boolean;
  hasSparkline?: boolean;
  hasInterlockBox?: boolean;
  hasTankProgress?: boolean;
  hasExhaustStatus?: boolean;
  hasVoltageButton?: boolean;
  valveClosed?: boolean;
}

export interface RoomClimate {
  id: string;
  code: string;
  name: string;
  floor: 1 | 2;
  temp: number;
  humidity: number;
  status: 'Nyaman' | 'Hangat' | 'Lembap';
  relayId?: string;
  pipeSensorId?: SensorId;
  xPercent: number;
  yPercent: number;
}

export interface ToastMessage {
  id: string;
  title: string;
  subtitle?: string;
  tone: 'info' | 'success' | 'warning' | 'error';
}
