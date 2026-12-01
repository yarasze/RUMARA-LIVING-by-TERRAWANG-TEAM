import React, { useState, useEffect, useRef } from 'react';
import { useRumara } from '../context/RumaraContext';

export const AuthScreen: React.FC = () => {
  const { authInitialTab, loginAsUser, loginAsGuest, showToast } = useRumara();
  const [authTab, setAuthTab] = useState<'login' | 'register'>(authInitialTab);

  // Login form state
  const [identifier, setIdentifier] = useState('budi.santoso@rumara.id');
  const [loginPassword, setLoginPassword] = useState('RumaraLiving#2025');
  const [showLoginPwd, setShowLoginPwd] = useState(false);

  // Register + WhatsApp OTP form state
  const [regName, setRegName] = useState('Farhan Maulana');
  const [regPhone, setRegPhone] = useState('812 3456 7890');
  const [regPassword, setRegPassword] = useState('RumaraLiving#2025');
  const [showRegPwd, setShowRegPwd] = useState(false);
  const [regNodeCode, setRegNodeCode] = useState('RMR-BDO-2024-X');
  const [otpDigits, setOtpDigits] = useState<string[]>(['4', '8', '2', '', '', '']);
  const [otpSeconds, setOtpSeconds] = useState<number>(45);
  const [agreeTerms, setAgreeTerms] = useState<boolean>(true);
  const [biometricScanning, setBiometricScanning] = useState<boolean>(false);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    setAuthTab(authInitialTab);
  }, [authInitialTab]);

  useEffect(() => {
    if (authTab !== 'register' || otpSeconds <= 0) return;
    const timer = setInterval(() => {
      setOtpSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [authTab, otpSeconds]);

  const formattedTimer = `00:${String(otpSeconds).padStart(2, '0')}`;

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, '').slice(-1);
    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = clean;
      return next;
    });
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otpDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleResendOtp = () => {
    setOtpSeconds(45);
    setOtpDigits(['4', '8', '2', '9', '1', '6']);
    showToast(
      'Kode OTP Terkirim via WhatsApp',
      `Kode 6 digit dikirim ke +62 ${regPhone}`,
      'success'
    );
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier.trim() || !loginPassword.trim()) {
      showToast('Lengkapi Kredensial', 'Masukkan email/telepon dan kata sandi Anda', 'warning');
      return;
    }
    const derivedName = identifier.includes('@')
      ? identifier.split('@')[0].replace(/[._]/g, ' ')
      : 'Budi Santoso';
    const titleName = derivedName
      .split(' ')
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    loginAsUser({
      name: titleName || 'Budi Santoso',
      role: 'Pemilik Rumah & Pengelola Properti',
      esp32NodeId: 'RMR-BDO-2024-X',
    });
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName.trim() || !regPhone.trim() || regPassword.length < 8) {
      showToast(
        'Data Belum Lengkap',
        'Pastikan nama, nomor WhatsApp, dan kata sandi (min. 8 karakter) terisi',
        'warning'
      );
      return;
    }
    if (!agreeTerms) {
      showToast('Persetujuan Diperlukan', 'Centang persetujuan ketentuan layanan terlebih dahulu', 'warning');
      return;
    }
    loginAsUser({
      name: regName.trim(),
      role: 'Pemilik Rumah Terverifikasi WA',
      esp32NodeId: regNodeCode.trim() || 'RMR-BDO-2024-X',
    });
  };

  const handleBiometric = () => {
    setBiometricScanning(true);
    showToast('Verifikasi Biometrik Terdeteksi', 'Memindai sidik jari perangkat...', 'info');
    setTimeout(() => {
      setBiometricScanning(false);
      loginAsUser({
        name: 'Budi Santoso',
        role: 'Pemilik Rumah (Biometrik Terverifikasi)',
        esp32NodeId: 'RMR-BDO-2024-X',
      });
    }, 1100);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col relative overflow-x-hidden">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-primary-container/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-24 w-[280px] h-[280px] bg-secondary-container/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-[300px] h-[300px] bg-surface-container-high/60 rounded-full blur-2xl" />
      </div>

      <main className="relative z-10 flex-1 flex items-center justify-center w-full px-4 py-6 lg:py-10">
        <div className="w-full max-w-md lg:max-w-4xl lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
          {/* Brand Identity Hero Column */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left mb-6 lg:mb-0">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high/70 shadow-sm mb-4">
              <span className="material-symbols-outlined material-symbols-filled text-[15px] text-primary">
                school
              </span>
              <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-semibold">
                By Terrawang Team · Widyatama University
              </span>
            </div>

            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-tr from-primary-container via-primary to-secondary-container p-0.5 shadow-xl shadow-primary/20 flex items-center justify-center mb-3">
              <div className="w-full h-full rounded-[14px] bg-gradient-to-br from-primary-container to-secondary flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
                <div className="relative z-10 flex flex-col items-center justify-center">
                  <svg
                    className="w-10 h-10 text-on-primary drop-shadow-sm"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M3 10.5L12 3l9 7.5V20a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 20v-9.5z"
                      fill="white"
                      fillOpacity="0.12"
                    />
                    <path d="M9 13.5a4.2 4.2 0 0 1 6 0" strokeWidth="2.2" />
                    <path d="M10.5 16a2.1 2.1 0 0 1 3 0" strokeWidth="2" />
                  </svg>
                  <div className="absolute top-5 right-2 w-2.5 h-2.5 rounded-full bg-error ring-2 ring-surface-container-lowest animate-pulse" />
                </div>
              </div>
            </div>

            <h1 className="text-[30px] leading-[38px] font-bold text-on-background tracking-tight mt-1 mb-1">
              RUMARA LIVING
            </h1>
            <p className="text-[13px] leading-5 text-on-surface-variant max-w-[280px]">
              Smart Home &amp; Building Health Monitoring
            </p>

            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary/10 text-tertiary">
              <span className="w-2 h-2 rounded-full bg-tertiary animate-ping" />
              <span className="text-[11px] font-semibold">
                {authTab === 'login' ? 'Node ESP32 & MQTT Ready' : 'Node ESP32 & Registrasi Akun'}
              </span>
            </div>

            {/* Station Live Preview Card (shown in left column on lg+) */}
            <div className="hidden lg:flex w-full mt-6 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">nest_eco_leaf</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] text-on-surface font-semibold">
                      Stasiun Bandung Barat
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  </div>
                  <span className="text-[12px] text-outline">Live Air Quality &amp; Room Index</span>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-[12px] font-bold text-tertiary">24.8°C</span>
                <p className="text-[11px] text-on-surface-variant">AQI 32 (Sehat)</p>
              </div>
            </div>
          </div>

          {/* Interactive Auth Card Column */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Segmented Navigation Controls */}
            <div className="w-full bg-surface-container p-1 rounded-2xl flex items-center shadow-inner mb-5">
              <button
                type="button"
                onClick={() => setAuthTab('login')}
                className={`flex-1 py-2.5 rounded-xl text-[14px] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                  authTab === 'login'
                    ? 'bg-surface-container-lowest text-primary shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-background font-semibold'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    authTab === 'login' ? 'material-symbols-filled' : ''
                  }`}
                >
                  login
                </span>
                <span>Masuk</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthTab('register')}
                className={`flex-1 py-2.5 rounded-xl text-[14px] transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                  authTab === 'register'
                    ? 'bg-surface-container-lowest text-primary shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-background font-semibold'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[18px] ${
                    authTab === 'register' ? 'material-symbols-filled' : ''
                  }`}
                >
                  person_add
                </span>
                <span>Daftar Akun</span>
              </button>
            </div>

            {authTab === 'login' ? (
              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    className="text-[12px] text-on-surface font-semibold flex items-center justify-between"
                    htmlFor="identifier-input"
                  >
                    <span>Email atau Nomor Telepon</span>
                    <span className="text-[11px] text-outline">ESP32 ID / Akun</span>
                  </label>
                  <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                    <div className="absolute left-3.5 flex items-center pointer-events-none text-primary">
                      <span className="material-symbols-outlined text-[20px]">alternate_email</span>
                    </div>
                    <input
                      id="identifier-input"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder="nama@email.com atau 08123456789"
                      className="w-full h-12 pl-11 pr-4 bg-transparent rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      className="text-[12px] text-on-surface font-semibold"
                      htmlFor="password-input"
                    >
                      Kata Sandi
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(
                          'Pemulihan Kata Sandi',
                          'Tautan reset dikirim ke WhatsApp & email terdaftar',
                          'info'
                        )
                      }
                      className="text-[11px] text-primary-container font-semibold hover:underline cursor-pointer"
                    >
                      Lupa Kata Sandi?
                    </button>
                  </div>
                  <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                    <div className="absolute left-3.5 flex items-center pointer-events-none text-primary">
                      <span className="material-symbols-outlined text-[20px]">lock</span>
                    </div>
                    <input
                      id="password-input"
                      type={showLoginPwd ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Masukkan kata sandi Anda"
                      className="w-full h-12 pl-11 pr-12 bg-transparent rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Toggle password visibility"
                      onClick={() => setShowLoginPwd((v) => !v)}
                      className="absolute right-3.5 flex items-center text-outline hover:text-on-surface p-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {showLoginPwd ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-container-low text-on-surface">
                  <div className="w-8 h-8 rounded-lg bg-primary-container/15 flex items-center justify-center shrink-0 text-primary">
                    <span className="material-symbols-outlined material-symbols-filled text-[20px]">
                      security
                    </span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant leading-relaxed">
                    Akun <span className="font-semibold text-on-surface">RUMARA LIVING</span>{' '}
                    digunakan untuk mengakses pemantauan kesehatan rumah, data sensor ESP32, dan
                    kontrol otomatisasi aman.
                  </p>
                </div>

                <button
                  type="submit"
                  className="w-full h-[50px] rounded-2xl bg-gradient-to-r from-primary-container to-primary text-on-primary text-[14px] font-bold shadow-md shadow-primary/25 active:scale-[0.99] transition-transform flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">sensors</span>
                  <span>Masuk ke Dashboard</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[12px] text-on-surface font-semibold" htmlFor="reg-name">
                    Nama Lengkap
                  </label>
                  <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                    <div className="absolute left-3.5 flex items-center pointer-events-none text-primary">
                      <span className="material-symbols-outlined text-[20px]">person</span>
                    </div>
                    <input
                      id="reg-name"
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder="Farhan Maulana"
                      className="w-full h-12 pl-11 pr-4 bg-transparent rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      className="text-[12px] text-on-surface font-semibold"
                      htmlFor="reg-phone"
                    >
                      Nomor WhatsApp Aktif
                    </label>
                    <span className="text-[11px] text-tertiary font-semibold flex items-center gap-0.5">
                      <span className="material-symbols-outlined text-[14px]">check_circle</span>
                      Siap Verifikasi
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 px-3.5 h-12 bg-surface-container-high rounded-xl text-on-surface text-[14px] shrink-0 font-bold">
                      <span className="text-xs font-extrabold text-primary">ID</span>
                      <span>+62</span>
                    </div>
                    <div className="relative flex-1 flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                      <input
                        id="reg-phone"
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="812 3456 7890"
                        className="w-full h-12 pl-3.5 pr-10 bg-transparent rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none"
                      />
                      <span className="material-symbols-outlined material-symbols-filled absolute right-3.5 text-tertiary text-[20px] pointer-events-none">
                        chat
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      className="text-[12px] text-on-surface font-semibold"
                      htmlFor="reg-password"
                    >
                      Kata Sandi Baru
                    </label>
                    <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                      <div className="absolute left-3.5 flex items-center pointer-events-none text-primary">
                        <span className="material-symbols-outlined text-[20px]">lock</span>
                      </div>
                      <input
                        id="reg-password"
                        type={showRegPwd ? 'text' : 'password'}
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Minimal 8 karakter"
                        className="w-full h-12 pl-11 pr-10 bg-transparent rounded-xl text-[15px] text-on-surface placeholder:text-outline focus:outline-none"
                      />
                      <button
                        type="button"
                        aria-label="Toggle password visibility"
                        onClick={() => setShowRegPwd((v) => !v)}
                        className="absolute right-2.5 flex items-center text-outline hover:text-on-surface p-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[19px]">
                          {showRegPwd ? 'visibility_off' : 'visibility'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] text-on-surface font-semibold" htmlFor="reg-node">
                      Kode Node ESP32 Hub
                    </label>
                    <div className="relative flex items-center bg-surface-container-lowest rounded-xl shadow-sm focus-within:ring-2 focus-within:ring-primary">
                      <div className="absolute left-3.5 flex items-center pointer-events-none text-primary">
                        <span className="material-symbols-outlined text-[20px]">developer_board</span>
                      </div>
                      <input
                        id="reg-node"
                        type="text"
                        value={regNodeCode}
                        onChange={(e) => setRegNodeCode(e.target.value)}
                        placeholder="RMR-BDO-2024-X"
                        className="w-full h-12 pl-11 pr-3 bg-transparent rounded-xl text-[14px] text-on-surface placeholder:text-outline focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* WhatsApp OTP Verification Box */}
                <div className="p-4 rounded-xl bg-surface-container-low text-on-surface shadow-sm border border-surface-container-high/60">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-primary-container/15 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined material-symbols-filled text-[18px]">
                          verified_user
                        </span>
                      </div>
                      <span className="text-[12px] font-bold text-on-surface">
                        Verifikasi Cepat WhatsApp OTP
                      </span>
                    </div>
                    <span className="text-[11px] text-outline font-semibold">Kode 6 Digit</span>
                  </div>
                  <p className="text-[13px] text-on-surface-variant mb-3 leading-relaxed">
                    Kode verifikasi telah dikirim via WhatsApp ke{' '}
                    <span className="font-semibold text-on-surface">+62 {regPhone}</span>
                  </p>
                  <div className="grid grid-cols-6 gap-2 mb-3">
                    {otpDigits.map((digit, idx) => (
                      <input
                        key={idx}
                        ref={(el) => {
                          otpRefs.current[idx] = el;
                        }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        aria-label={`Digit OTP ${idx + 1}`}
                        value={digit}
                        onChange={(e) => handleOtpChange(idx, e.target.value)}
                        onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                        className="h-12 w-full bg-surface-container-lowest text-primary rounded-xl text-center text-[20px] font-bold shadow-sm border border-surface-container-high/70 focus:outline-none focus:ring-2 focus:ring-primary tabular-nums"
                      />
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-on-surface-variant">
                      <span className="material-symbols-outlined text-[15px] text-tertiary animate-spin">
                        progress_activity
                      </span>
                      <span>
                        Kirim ulang dalam{' '}
                        <span className="font-bold text-tertiary tabular-nums">
                          {formattedTimer}
                        </span>
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      className="text-[11px] text-primary font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Kirim via WA</span>
                      <span className="material-symbols-outlined text-[13px]">arrow_forward</span>
                    </button>
                  </div>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer pt-0.5 px-0.5">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded accent-primary-container cursor-pointer"
                  />
                  <span className="text-[13px] text-on-surface-variant leading-relaxed">
                    Saya menyetujui{' '}
                    <span className="text-primary font-semibold">Ketentuan Layanan</span> dan izin
                    integrasi sensor telemetri ESP32 &amp; broker MQTT secara aman.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full h-[50px] rounded-xl bg-gradient-to-r from-primary-container to-primary text-on-primary text-[14px] shadow-md active:scale-[0.99] transition-transform flex items-center justify-center gap-2 font-bold cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[20px]">how_to_reg</span>
                  <span>Verifikasi OTP &amp; Buat Akun</span>
                </button>
              </form>
            )}

            {/* Switch Prompt */}
            <div className="flex items-center justify-center mt-4">
              <p className="text-[13px] text-on-surface-variant">
                {authTab === 'login' ? 'Belum memiliki akun?' : 'Sudah memiliki akun?'}{' '}
                <button
                  type="button"
                  onClick={() => setAuthTab(authTab === 'login' ? 'register' : 'login')}
                  className="text-primary font-semibold hover:underline ml-1 cursor-pointer"
                >
                  {authTab === 'login' ? 'Daftar Akun Sekarang' : 'Masuk di Sini'}
                </button>
              </p>
            </div>

            {/* Subtle Divider */}
            <div className="relative my-4 flex items-center justify-center">
              <div className="w-full h-px bg-surface-container-high" />
              <span className="px-3 bg-surface text-[11px] text-outline uppercase tracking-wider whitespace-nowrap">
                atau lanjutkan dengan
              </span>
            </div>

            {/* Quick Sign-in Grid: Biometric & WhatsApp OTP */}
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <button
                type="button"
                onClick={handleBiometric}
                disabled={biometricScanning}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow active:scale-95 group text-center cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container mb-1.5 group-hover:bg-primary-container group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined text-[24px]">fingerprint</span>
                </div>
                <span className="text-[12px] text-on-surface font-semibold">
                  {biometricScanning ? 'Memindai...' : 'Biometrik'}
                </span>
                <span className="text-[11px] text-outline">Fingerprint / Face ID</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthTab('register');
                  handleResendOtp();
                }}
                className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm hover:shadow-md transition-shadow active:scale-95 group text-center cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-tertiary-container/15 flex items-center justify-center text-tertiary mb-1.5 group-hover:bg-tertiary group-hover:text-on-tertiary transition-colors">
                  <span className="material-symbols-outlined text-[24px]">chat</span>
                </div>
                <span className="text-[12px] text-on-surface font-semibold">WhatsApp OTP</span>
                <span className="text-[11px] text-outline">Kode Sekali Pakai</span>
              </button>
            </div>

            {/* Guest Access Option */}
            <button
              type="button"
              onClick={loginAsGuest}
              className="w-full py-3 px-4 rounded-xl bg-surface-container-low text-on-surface-variant text-[14px] font-semibold hover:text-on-surface hover:bg-surface-container-high transition-colors flex items-center justify-center gap-2 active:scale-[0.99] cursor-pointer"
            >
              <span className="material-symbols-outlined text-[20px]">person_outline</span>
              <span>Jelajahi Dashboard sebagai Tamu</span>
              <span className="material-symbols-outlined text-[16px] text-outline ml-auto">
                arrow_forward_ios
              </span>
            </button>

            {/* Mobile Station Preview Pill */}
            <div className="lg:hidden mt-4 p-3.5 rounded-2xl bg-surface-container-lowest shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[22px]">nest_eco_leaf</span>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[12px] text-on-surface font-semibold">
                      Stasiun Bandung Barat
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  </div>
                  <span className="text-[12px] text-outline">Live Air Quality &amp; Room Index</span>
                </div>
              </div>
              <div className="text-right tabular-nums">
                <span className="text-[12px] font-bold text-tertiary">24.8°C</span>
                <p className="text-[11px] text-on-surface-variant">AQI 32 (Sehat)</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
