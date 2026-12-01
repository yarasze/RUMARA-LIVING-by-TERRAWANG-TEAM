import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  TabId,
  UserProfile,
  SensorId,
  SimulationScenario,
  PipeSensorNode,
  RelayDevice,
  DoorLockState,
  AutomationSchedule,
  SmartScenarioId,
  MqttLogEntry,
  NotificationItem,
  RoomClimate,
  ToastMessage,
} from '../types/rumara';

interface RumaraContextValue {
  isAuthenticated: boolean;
  authInitialTab: 'login' | 'register';
  user: UserProfile;
  activeTab: TabId;
  mqttConnected: boolean;
  selectedSensorId: SensorId;
  simulationScenario: SimulationScenario;
  s03ValveClosed: boolean;
  mainValveOpen: boolean;
  pumpRunning: boolean;
  tankLevelPercent: number;
  relays: RelayDevice[];
  totalWatts: number;
  locks: DoorLockState[];
  activeScenario: SmartScenarioId;
  schedules: AutomationSchedule[];
  mqttLogs: MqttLogEntry[];
  notifications: NotificationItem[];
  unreadCount: number;
  rooms: RoomClimate[];
  sensorDatabase: Record<SensorId, PipeSensorNode>;
  toast: ToastMessage | null;
  loginAsUser: (profile: Partial<UserProfile>) => void;
  loginAsGuest: () => void;
  logoutToAuth: (tab?: 'login' | 'register') => void;
  setActiveTab: (tab: TabId) => void;
  setSelectedSensorId: (id: SensorId) => void;
  applySimulationScenario: (scenario: SimulationScenario) => void;
  closeEmergencyValveS03: () => void;
  resetValveS03: () => void;
  toggleRelay: (relayId: string) => void;
  unlockDoorTemporarily: (lockId: 'main' | 'back') => void;
  lockDoorImmediately: (lockId: 'main' | 'back') => void;
  activateSmartScenario: (scenarioId: SmartScenarioId) => void;
  toggleSchedule: (scheduleId: string) => void;
  addSchedule: (title: string, description: string) => void;
  startWaterPump: () => void;
  markAllNotificationsRead: () => void;
  clearYesterdayNotifications: () => void;
  dismissNotification: (id: string) => void;
  showToast: (title: string, subtitle?: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
}

const initialSensorDatabase: Record<SensorId, PipeSensorNode> = {
  S03: {
    id: 'S03',
    title: 'Node S03',
    shortLabel: 'S03 · Cuci (Bocor)',
    status: 'Kebocoran Kritis',
    severity: 'critical',
    location: 'Fitting PVC Mesin Cuci · Area Cuci, Lt. 1',
    floor: 1,
    pressure: '0.8',
    pressureSub: 'Drop -62%',
    flow: '+4.2',
    flowSub: 'Aliran Liar',
    water: '120',
    waterSub: 'Basah Total',
    solenoid: 'Tertutup Otomatis (Fail-Safe)',
    iconName: 'plumbing',
  },
  S04: {
    id: 'S04',
    title: 'Node S04',
    shortLabel: 'S04 · Meteran Depan',
    status: 'Fluktuasi Tekanan',
    severity: 'warning',
    location: 'Meteran Air PDAM Depan · Halaman Depan',
    floor: 1,
    pressure: '1.8',
    pressureSub: 'Tekanan Rendah',
    flow: '1.1',
    flowSub: 'Laju Wajar',
    water: '4.8k',
    waterSub: 'Kering (Normal)',
    solenoid: 'Terbuka Penuh',
    iconName: 'water',
  },
  S01: {
    id: 'S01',
    title: 'Node S01',
    shortLabel: 'S01 · Dapur',
    status: 'Kondisi Prima',
    severity: 'normal',
    location: 'Wastafel & RO Filter · Dapur Bersih, Lt. 1',
    floor: 1,
    pressure: '2.4',
    pressureSub: 'Stabil Normal',
    flow: '0.0',
    flowSub: 'Tidak Ada Aliran',
    water: '9.2k',
    waterSub: 'Kering 100%',
    solenoid: 'Siaga Siap',
    iconName: 'countertops',
  },
  S02: {
    id: 'S02',
    title: 'Node S02',
    shortLabel: 'S02 · KM Mandi',
    status: 'Kondisi Normal',
    severity: 'normal',
    location: 'Distribusi Keran & Shower · KM Mandi Utama, Lt. 1',
    floor: 1,
    pressure: '2.1',
    pressureSub: 'Optimal',
    flow: '0.0',
    flowSub: 'Katup Rapat',
    water: '7.5k',
    waterSub: 'Kering',
    solenoid: 'Normal Siaga',
    iconName: 'shower',
  },
  S05: {
    id: 'S05',
    title: 'Node S05',
    shortLabel: 'S05 · Riser Lt.2',
    status: 'Standby Dinding',
    severity: 'standby',
    location: 'Sensor Kelembapan Partisi · Kamar Tidur 1 & Lt. 2',
    floor: 2,
    pressure: '1.9',
    pressureSub: 'Riser Lt. 2',
    flow: '0.0',
    flowSub: 'N/A',
    water: '8.9k',
    waterSub: 'Kering Aman',
    solenoid: 'Tidak Ada Relai',
    iconName: 'sensors',
  },
};

const initialRelays: RelayDevice[] = [
  {
    id: 'R01',
    code: 'Relay R01',
    name: 'Lampu Ruang Tamu',
    roomId: 'R2',
    watts: 28,
    detail: 'Relay R01 • Konsumsi 28W • 220V',
    isOn: true,
    iconName: 'light',
  },
  {
    id: 'R02',
    code: 'Relay R02',
    name: 'Lampu Kamar Tidur',
    roomId: 'R1',
    watts: 15,
    detail: 'Relay R02 • Daya 15W',
    isOn: false,
    iconName: 'nightlight',
  },
  {
    id: 'R03',
    code: 'Relay R03',
    name: 'Lampu Dapur',
    roomId: 'R3',
    watts: 20,
    detail: 'Relay R03 • Daya 20W',
    isOn: false,
    iconName: 'soup_kitchen',
  },
  {
    id: 'R04',
    code: 'Relay R04',
    name: 'Lampu Kamar Mandi',
    roomId: 'R4',
    watts: 12,
    detail: 'Relay R04 • Daya 12W',
    isOn: false,
    iconName: 'bathtub',
  },
  {
    id: 'R05',
    code: 'Relay R05',
    name: 'Lampu Ruang Keluarga',
    roomId: 'R5',
    watts: 35,
    detail: 'Relay R05 • Daya 35W • Warm White',
    isOn: true,
    iconName: 'tv_gen',
  },
  {
    id: 'R06',
    code: 'Relay R06',
    name: 'Lampu Teras Depan',
    roomId: 'R6',
    watts: 18,
    detail: 'Relay R06 • Sensor Otomatis Aktif',
    isOn: true,
    isAutoLdr: true,
    iconName: 'brightness_medium',
  },
];

const initialLocks: DoorLockState[] = [
  {
    id: 'main',
    name: 'Kunci Pintu Utama',
    subtitle: 'Smart Solenoid Lock 12V High-Security',
    locked: true,
    unlockCountdown: 0,
  },
  {
    id: 'back',
    name: 'Kunci Pintu Belakang',
    subtitle: 'Smart Solenoid Lock 12V • Teras Belakang',
    locked: true,
    unlockCountdown: 0,
  },
];

const initialSchedules: AutomationSchedule[] = [
  {
    id: 'sch-1',
    title: 'Otomasi Lampu Fajar & Senja',
    description: 'ON 17:45 • OFF 05:30 (Setiap Hari)',
    iconName: 'routine',
    accentType: 'secondary',
    active: true,
  },
  {
    id: 'sch-2',
    title: 'Isi Toren Air Otomatis',
    description: 'ON: <25% • OFF: ≥90% (Sensor Level)',
    iconName: 'waves',
    accentType: 'primary',
    active: true,
  },
  {
    id: 'sch-3',
    title: 'Kunci Otomatis Pintu Malam',
    description: 'Pukul 22:00 WIB kunci otomatis semua akses',
    iconName: 'lock_clock',
    accentType: 'secondary',
    active: true,
  },
];

const initialMqttLogs: MqttLogEntry[] = [
  {
    id: 'log-1',
    time: '10:41:22',
    title: 'Solenoid Cabang Area Cuci → CLOSED',
    trigger: 'Trigger: Sensor Kebocoran S03 (Status Pipa Kritis)',
    tone: 'error',
  },
  {
    id: 'log-2',
    time: '08:30:15',
    title: 'Pompa Pengisian Toren → OFF',
    trigger: 'Trigger: Level Toren 78% Cukup (Batas Threshold Operasional)',
    tone: 'primary',
  },
  {
    id: 'log-3',
    time: '06:00:00',
    title: 'Lampu Teras Depan → OFF',
    trigger: 'Trigger: Penjadwalan Subuh & Sensor Cahaya Terang',
    tone: 'neutral',
  },
  {
    id: 'log-4',
    time: '22:00:00',
    title: 'Kunci Pintu Utama & Belakang → LOCKED',
    trigger: 'Trigger: Rutinitas Jam Malam (Skenario Hunian Aman)',
    tone: 'tertiary',
  },
];

const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    severity: 'critical',
    group: 'urgent',
    badgeLabel: 'KRITIS',
    secondaryBadge: 'BELUM DITINDAKI',
    timeLabel: '09:14 WIB (15 mnt lalu)',
    sensorHighlight: 'S03',
    sensorLabel: '(Flow & Pressure) • Lt. 1 Area Cuci & Sanitasi',
    sensorIcon: 'plumbing',
    title: 'Indikasi Kebocoran Jalur Pipa Utama',
    titleIcon: 'water_damage',
    description:
      'Laju aliran air tercatat 14.8 L/menit terus menerus saat tidak ada aktuator aktif. Tekanan air turun drastis di bawah 0.8 Bar yang mengindikasikan retakan sambungan pipa sekunder.',
    read: false,
    dismissed: false,
    hasSparkline: true,
    valveClosed: false,
  },
  {
    id: 'notif-2',
    severity: 'critical',
    group: 'urgent',
    badgeLabel: 'KRITIS',
    secondaryBadge: 'AKTUASI AKTIF',
    timeLabel: '08:45 WIB',
    sensorHighlight: 'G-01',
    sensorLabel: '(Gas MQ-2) • Lt. 1 Dapur Bersih',
    sensorIcon: 'detector_smoke',
    title: 'Konsentrasi Gas Terdeteksi di Ambang Batas',
    titleIcon: 'propane',
    description:
      'Sensor mendeteksi kadar gas LPG mencapai 420 ppm (ambang batas aman < 200 ppm). Katup solenoid gas dapur telah dinonaktifkan otomatis oleh sistem interlock. Harap buka jendela dan ventilasi segera.',
    read: false,
    dismissed: false,
    hasInterlockBox: true,
  },
  {
    id: 'notif-3',
    severity: 'warning',
    group: 'earlier',
    badgeLabel: 'PERINGATAN',
    timeLabel: '07:30 WIB',
    sensorHighlight: 'W-02',
    sensorLabel: '(Level Ultrasonik Toren Atas)',
    sensorIcon: 'water_ph',
    title: 'Level Air Toren Rendah (< 25%)',
    description:
      'Level toren air menyentuh batas cadangan bawah (21%). Pompa hisap otomatis disiagakan untuk proses pengisian terjadwal.',
    read: false,
    dismissed: false,
    hasTankProgress: true,
  },
  {
    id: 'notif-4',
    severity: 'warning',
    group: 'earlier',
    badgeLabel: 'PERINGATAN',
    timeLabel: '07:05 WIB',
    sensorHighlight: 'R4-H',
    sensorLabel: '(Sensor DHT22 Mandi) • Lt. 2',
    sensorIcon: 'humidity_percentage',
    title: 'Kelembapan Ruangan Melebihi 78%',
    description:
      'Kelembapan udara mencapai 82% setelah siklus mandi air panas. Exhaust ventilasi telah diaktifkan otomatis pada daya hisap maksimum hingga kelembapan < 65%.',
    read: true,
    dismissed: false,
    hasExhaustStatus: true,
  },
  {
    id: 'notif-5',
    severity: 'critical',
    group: 'earlier',
    badgeLabel: 'KRITIS',
    secondaryBadge: 'SELESAI OTOMATIS',
    timeLabel: '06:12 WIB',
    sensorHighlight: 'E-01',
    sensorLabel: '(Power Monitoring CT Clamp)',
    sensorIcon: 'bolt',
    title: 'Fluktuasi Tegangan Listrik Ekstrem (Kelistrikan)',
    description:
      'Tegangan suplai PLN melonjak ke 252 Volt selama 8 detik sebelum unit stabilizer meredam beban. Sistem menyarankan inspeksi berkala pada sirkuit peralatan elektronik sensitif.',
    read: true,
    dismissed: false,
    hasVoltageButton: true,
  },
  {
    id: 'notif-6',
    severity: 'info',
    group: 'yesterday',
    badgeLabel: 'INFORMASI',
    timeLabel: 'Kemarin, 22:00 WIB',
    sensorHighlight: 'D-01',
    sensorLabel: '(Smart Lock Solenoid Gerbang)',
    sensorIcon: 'lock',
    title: 'Pintu Masuk Utama Terkunci Otomatis',
    description:
      'Rutinitas "Kunci Otomatis Malam" sukses dieksekusi sesuai jadwal jam 22:00 WIB. Seluruh sensor kontak perimeter gerbang depan terverifikasi tertutup rapat dan aman.',
    read: true,
    dismissed: false,
  },
  {
    id: 'notif-7',
    severity: 'warning',
    group: 'yesterday',
    badgeLabel: 'PERINGATAN',
    timeLabel: 'Kemarin, 21:40 WIB',
    sensorHighlight: 'Q-02',
    sensorLabel: '(Turbidity Probe Filtrasi)',
    sensorIcon: 'filter_alt',
    title: 'Kekeruhan Air Meningkat Sementara (2.8 NTU)',
    description:
      'Kekeruhan air baku PDAM sempat menyentuh 2.8 NTU saat proses backwash otomatis. Sensor mengonfirmasi filtrasi kini telah stabil kembali pada nilai jernih 1.6 NTU.',
    read: true,
    dismissed: false,
  },
  {
    id: 'notif-8',
    severity: 'info',
    group: 'yesterday',
    badgeLabel: 'INFORMASI',
    timeLabel: 'Kemarin, 14:15 WIB',
    sensorHighlight: 'Node ESP32 Master Hub IoT',
    sensorLabel: '',
    sensorIcon: 'hub',
    title: 'Sinkronisasi Firmware Mikrokontroler Berhasil',
    description:
      'Pembaruan modul komunikasi protokol MQTT v2.4 dan kalibrasi offset sensor selesai tanpa gangguan interrupsi jaringan. Seluruh 34 simpul hunian terhubung stabil.',
    read: true,
    dismissed: false,
  },
];

const initialRooms: RoomClimate[] = [
  { id: 'R1', code: 'R1', name: 'Kamar', floor: 1, temp: 26.0, humidity: 60, status: 'Nyaman', relayId: 'R02', pipeSensorId: 'S05', xPercent: 72, yPercent: 58 },
  { id: 'R2', code: 'R2', name: 'Ruang Tamu', floor: 1, temp: 28.0, humidity: 58, status: 'Nyaman', relayId: 'R01', pipeSensorId: 'S04', xPercent: 28, yPercent: 72 },
  { id: 'R3', code: 'R3', name: 'Dapur', floor: 1, temp: 29.0, humidity: 62, status: 'Nyaman', relayId: 'R03', pipeSensorId: 'S01', xPercent: 28, yPercent: 28 },
  { id: 'R4', code: 'R4', name: 'Kamar Mandi', floor: 1, temp: 27.0, humidity: 70, status: 'Nyaman', relayId: 'R04', pipeSensorId: 'S02', xPercent: 72, yPercent: 24 },
  { id: 'R5', code: 'R5', name: 'R. Keluarga', floor: 2, temp: 27.0, humidity: 57, status: 'Nyaman', relayId: 'R05', pipeSensorId: 'S05', xPercent: 32, yPercent: 45 },
];

const RumaraContext = createContext<RumaraContextValue | undefined>(undefined);

function getNowTimestamp(): string {
  const now = new Date();
  return now.toTimeString().slice(0, 8);
}

export const RumaraProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Start directly on Dashboard (Beranda) so the app opens immediately into the live IoT command center,
  // while Login / Register / WhatsApp OTP is 1-click accessible via the profile/auth switch in header!
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');
  const [user, setUser] = useState<UserProfile>({
    name: 'Budi Santoso',
    shortName: 'Budi',
    role: 'Pemilik Rumah & Pengelola Properti',
    isGuest: false,
    esp32NodeId: 'RMR-BDO-2024-X',
  });

  const [activeTab, setActiveTab] = useState<TabId>('beranda');
  const [selectedSensorId, setSelectedSensorId] = useState<SensorId>('S03');
  const [simulationScenario, setSimulationScenario] = useState<SimulationScenario>('leak');
  const [s03ValveClosed, setS03ValveClosed] = useState<boolean>(true);
  const [mainValveOpen, setMainValveOpen] = useState<boolean>(true);
  const [pumpRunning, setPumpRunning] = useState<boolean>(false);
  const [tankLevelPercent, setTankLevelPercent] = useState<number>(78);
  const [relays, setRelays] = useState<RelayDevice[]>(initialRelays);
  const [locks, setLocks] = useState<DoorLockState[]>(initialLocks);
  const [activeScenario, setActiveScenario] = useState<SmartScenarioId>('sleep');
  const [schedules, setSchedules] = useState<AutomationSchedule[]>(initialSchedules);
  const [mqttLogs, setMqttLogs] = useState<MqttLogEntry[]>(initialMqttLogs);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const showToast = useCallback(
    (title: string, subtitle?: string, tone: ToastMessage['tone'] = 'info') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToast({ id, title, subtitle, tone });
    },
    []
  );

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      setToast(null);
    }, 3400);
    return () => clearTimeout(timer);
  }, [toast]);

  // Countdown for 30s temporary door unlock
  useEffect(() => {
    const hasCountdown = locks.some((l) => !l.locked && l.unlockCountdown > 0);
    if (!hasCountdown) return;
    const interval = setInterval(() => {
      setLocks((prev) =>
        prev.map((lock) => {
          if (lock.locked || lock.unlockCountdown <= 0) return lock;
          if (lock.unlockCountdown <= 1) {
            return { ...lock, locked: true, unlockCountdown: 0 };
          }
          return { ...lock, unlockCountdown: lock.unlockCountdown - 1 };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [locks]);

  const appendMqttLog = useCallback((title: string, trigger: string, tone: MqttLogEntry['tone']) => {
    setMqttLogs((prev) => [
      {
        id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        time: getNowTimestamp(),
        title,
        trigger,
        tone,
      },
      ...prev.slice(0, 9),
    ]);
  }, []);

  const totalWatts = useMemo(() => {
    const baseLoad = 700;
    const relayLoad = relays.reduce((sum, r) => (r.isOn ? sum + r.watts : sum), 0);
    return baseLoad + relayLoad;
  }, [relays]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read && !n.dismissed).length,
    [notifications]
  );

  const loginAsUser = useCallback(
    (profile: Partial<UserProfile>) => {
      const fullName = profile.name?.trim() || 'Budi Santoso';
      const shortName = fullName.split(' ')[0] || 'User';
      setUser({
        name: fullName,
        shortName,
        role: profile.role || 'Pemilik Rumah & Pengelola Properti',
        isGuest: false,
        esp32NodeId: profile.esp32NodeId || 'RMR-BDO-2024-X',
      });
      setIsAuthenticated(true);
      setActiveTab('beranda');
      showToast(`Selamat datang, ${fullName}`, 'Koneksi broker MQTT TLS 1.3 aktif', 'success');
    },
    [showToast]
  );

  const loginAsGuest = useCallback(() => {
    setUser({
      name: 'Tamu Pengunjung',
      shortName: 'Tamu',
      role: 'Mode Pratinjau Baca-Saja',
      isGuest: true,
      esp32NodeId: 'DEMO-BDO-01',
    });
    setIsAuthenticated(true);
    setActiveTab('beranda');
    showToast('Masuk sebagai Tamu', 'Anda menjelajahi telemetri demo RUMARA LIVING', 'info');
  }, [showToast]);

  const logoutToAuth = useCallback((tab: 'login' | 'register' = 'login') => {
    setAuthInitialTab(tab);
    setIsAuthenticated(false);
  }, []);

  const applySimulationScenario = useCallback(
    (scenario: SimulationScenario) => {
      setSimulationScenario(scenario);
      if (scenario === 'leak') {
        setSelectedSensorId('S03');
        setS03ValveClosed(true);
        appendMqttLog(
          'Simulasi Kebocoran S03 → FAIL-SAFE',
          'Trigger: Pengujian Purwarupa IoT (Area Cuci 4.2 L/m)',
          'error'
        );
        showToast('Skenario Kebocoran S03 Aktif', 'Solenoid fail-safe menutup aliran dalam 0.35s', 'error');
      } else if (scenario === 'warning') {
        setSelectedSensorId('S04');
        appendMqttLog(
          'Peringatan Fluktuasi Tekanan S04',
          'Trigger: Pengujian Purwarupa IoT (1.8 Bar PDAM)',
          'neutral'
        );
        showToast('Skenario Peringatan S04', 'Tekanan meteran PDAM menurun ke 1.8 Bar', 'warning');
      } else if (scenario === 'normal') {
        setSelectedSensorId('S01');
        setS03ValveClosed(false);
        setMainValveOpen(true);
        appendMqttLog(
          'Semua Node Hidrolik → NORMAL',
          'Trigger: Reset Simulasi Purwarupa IoT',
          'tertiary'
        );
        showToast('Semua Jalur Pipa Normal', 'Tekanan & aliran air 100% stabil', 'success');
      } else {
        setSelectedSensorId('S05');
        appendMqttLog(
          'Node S05 Riser Lt.2 → STANDBY',
          'Trigger: Simulasi Sensor Terputus (Ping Timeout)',
          'neutral'
        );
        showToast('Simulasi Sensor Terputus (S05)', 'Node S05 masuk mode diagnosa standby', 'warning');
      }
    },
    [appendMqttLog, showToast]
  );

  const closeEmergencyValveS03 = useCallback(() => {
    setS03ValveClosed(true);
    setNotifications((prev) =>
      prev.map((n) => (n.id === 'notif-1' ? { ...n, valveClosed: true, read: true } : n))
    );
    appendMqttLog(
      'Solenoid Cabang Area Cuci → CLOSED',
      'Trigger: Perintah Isolasi Darurat Pengguna',
      'error'
    );
    showToast('Katup Solenoid S03 Terisolasi', 'Aliran air Area Cuci dihentikan aman', 'success');
  }, [appendMqttLog, showToast]);

  const resetValveS03 = useCallback(() => {
    setS03ValveClosed(false);
    setSimulationScenario('normal');
    appendMqttLog(
      'Solenoid Area Cuci (S03) → RESET OPEN',
      'Trigger: Konfirmasi Perbaikan & Reset via Aplikasi',
      'primary'
    );
    showToast('Katup S03 Direset', 'Sistem proteksi kembali ke pemantauan normal', 'success');
  }, [appendMqttLog, showToast]);

  const toggleRelay = useCallback(
    (relayId: string) => {
      setRelays((prev) =>
        prev.map((relay) => {
          if (relay.id !== relayId) return relay;
          const nextState = !relay.isOn;
          appendMqttLog(
            `${relay.name} → ${nextState ? 'ON' : 'OFF'}`,
            `Trigger: Kontrol Manual (${relay.code})`,
            nextState ? 'primary' : 'neutral'
          );
          return { ...relay, isOn: nextState };
        })
      );
    },
    [appendMqttLog]
  );

  const unlockDoorTemporarily = useCallback(
    (lockId: 'main' | 'back') => {
      setLocks((prev) =>
        prev.map((lock) =>
          lock.id === lockId ? { ...lock, locked: false, unlockCountdown: 30 } : lock
        )
      );
      const label = lockId === 'main' ? 'Pintu Utama' : 'Pintu Belakang';
      appendMqttLog(`${label} → UNLOCKED (30d)`, 'Trigger: Akses Aplikasi Terotorisasi', 'primary');
      showToast(`${label} Dibuka 30 Detik`, 'Akan mengunci otomatis setelah timer habis', 'info');
    },
    [appendMqttLog, showToast]
  );

  const lockDoorImmediately = useCallback(
    (lockId: 'main' | 'back') => {
      setLocks((prev) =>
        prev.map((lock) => (lock.id === lockId ? { ...lock, locked: true, unlockCountdown: 0 } : lock))
      );
      const label = lockId === 'main' ? 'Pintu Utama' : 'Pintu Belakang';
      appendMqttLog(`${label} → LOCKED`, 'Trigger: Penguncian Manual Rapat', 'tertiary');
      showToast(`${label} Terkunci Rapat`, 'Solenoid lock terverifikasi LOCKED', 'success');
    },
    [appendMqttLog, showToast]
  );

  const activateSmartScenario = useCallback(
    (scenarioId: SmartScenarioId) => {
      setActiveScenario(scenarioId);
      if (scenarioId === 'home') {
        setRelays((prev) =>
          prev.map((r) => ({ ...r, isOn: ['R01', 'R05', 'R06'].includes(r.id) }))
        );
        setLocks((prev) =>
          prev.map((l) => (l.id === 'main' ? { ...l, locked: false, unlockCountdown: 30 } : l))
        );
        setMainValveOpen(true);
        appendMqttLog('Skenario: Pulang ke Rumah → AKTIF', 'Trigger: Preset Hunian Pintar', 'primary');
        showToast('Skenario Pulang ke Rumah Aktif', 'Lampu utama nyala & pintu utama dibuka 30 detik', 'success');
      } else if (scenarioId === 'sleep') {
        setRelays((prev) =>
          prev.map((r) => ({ ...r, isOn: ['R01', 'R05', 'R06'].includes(r.id) }))
        );
        setLocks((prev) => prev.map((l) => ({ ...l, locked: true, unlockCountdown: 0 })));
        appendMqttLog('Skenario: Tidur Nyenyak → AKTIF', 'Trigger: Preset Hunian Pintar', 'tertiary');
        showToast('Skenario Tidur Nyenyak Aktif', 'Pencahayaan redup & seluruh perimeter terkunci', 'info');
      } else if (scenarioId === 'away') {
        setRelays((prev) => prev.map((r) => ({ ...r, isOn: r.id === 'R06' })));
        setLocks((prev) => prev.map((l) => ({ ...l, locked: true, unlockCountdown: 0 })));
        setS03ValveClosed(true);
        appendMqttLog('Skenario: Tinggalkan Rumah → AKTIF', 'Trigger: Kunci Total & Valve Safety', 'primary');
        showToast('Mode Tinggalkan Rumah Aktif', 'Semua lampu dalam mati, kunci rapat & valve aman', 'info');
      } else if (scenarioId === 'emergency') {
        setS03ValveClosed(true);
        setMainValveOpen(false);
        appendMqttLog('DARURAT: Isolasi Pipa Air → CLOSED ALL', 'Trigger: Saklar Darurat Pengguna', 'error');
        showToast('Isolasi Pipa Darurat Aktif', 'Seluruh katup solenoid air ditutup seketika', 'error');
      }
    },
    [appendMqttLog, showToast]
  );

  const toggleSchedule = useCallback(
    (scheduleId: string) => {
      setSchedules((prev) =>
        prev.map((s) => (s.id === scheduleId ? { ...s, active: !s.active } : s))
      );
    },
    []
  );

  const addSchedule = useCallback(
    (title: string, description: string) => {
      const newSch: AutomationSchedule = {
        id: `sch-${Date.now()}`,
        title,
        description,
        iconName: 'schedule',
        accentType: 'primary',
        active: true,
      };
      setSchedules((prev) => [...prev, newSch]);
      appendMqttLog(`Jadwal Baru: ${title} → REGISTERED`, 'Trigger: Penjadwalan Otomasi Pengguna', 'primary');
      showToast('Rutinitas Otomasi Ditambahkan', title, 'success');
    },
    [appendMqttLog, showToast]
  );

  const startWaterPump = useCallback(() => {
    setPumpRunning(true);
    setTankLevelPercent((prev) => Math.min(92, Math.max(prev, 78)));
    appendMqttLog('Pompa Pengisian Toren → ON', 'Trigger: Aktivasi Manual dari Notifikasi', 'primary');
    showToast('Pompa Air Diaktifkan', 'Mengisi tandon atas menuju target kapasitas 90%', 'success');
  }, [appendMqttLog, showToast]);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('Semua Notifikasi Ditandai Dibaca', 'Ringkasan insiden telah diperbarui', 'success');
  }, [showToast]);

  const clearYesterdayNotifications = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => (n.group === 'yesterday' ? { ...n, dismissed: true, read: true } : n))
    );
    showToast('Arsip Kemarin Dibersihkan', 'Log 24 jam lalu telah diarsipkan', 'info');
  }, [showToast]);

  const dismissNotification = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, dismissed: true, read: true } : n))
    );
  }, []);

  const value: RumaraContextValue = {
    isAuthenticated,
    authInitialTab,
    user,
    activeTab,
    mqttConnected: true,
    selectedSensorId,
    simulationScenario,
    s03ValveClosed,
    mainValveOpen,
    pumpRunning,
    tankLevelPercent,
    relays,
    totalWatts,
    locks,
    activeScenario,
    schedules,
    mqttLogs,
    notifications,
    unreadCount,
    rooms: initialRooms,
    sensorDatabase: initialSensorDatabase,
    toast,
    loginAsUser,
    loginAsGuest,
    logoutToAuth,
    setActiveTab,
    setSelectedSensorId,
    applySimulationScenario,
    closeEmergencyValveS03,
    resetValveS03,
    toggleRelay,
    unlockDoorTemporarily,
    lockDoorImmediately,
    activateSmartScenario,
    toggleSchedule,
    addSchedule,
    startWaterPump,
    markAllNotificationsRead,
    clearYesterdayNotifications,
    dismissNotification,
    showToast,
    dismissToast,
  };

  return <RumaraContext.Provider value={value}>{children}</RumaraContext.Provider>;
};

export function useRumara(): RumaraContextValue {
  const ctx = useContext(RumaraContext);
  if (!ctx) {
    throw new Error('useRumara must be used within RumaraProvider');
  }
  return ctx;
}
