import React, { useState } from 'react';
import { useRumara } from '../context/RumaraContext';

export const DenahScreen: React.FC = () => {
  const { rooms, relays, toggleRelay, setActiveTab, setSelectedSensorId, simulationScenario } =
    useRumara();
  const [selectedFloor, setSelectedFloor] = useState<1 | 2>(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('R2');

  const floorRooms = rooms.filter((r) => r.floor === selectedFloor);
  const activeRoom = rooms.find((r) => r.id === selectedRoomId) || rooms[0];
  const activeRelay = relays.find((rl) => rl.id === activeRoom.relayId);

  return (
    <div className="flex flex-col w-full gap-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
            Tata Ruang &amp; Mikroklimat
          </span>
          <h1 className="text-[22px] sm:text-[24px] font-bold text-on-surface tracking-tight">
            Denah Ruangan &amp; Kontrol Zona
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setActiveTab('peta')}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary-fixed text-on-primary-fixed text-[12px] font-bold hover:bg-primary-fixed-dim transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-[16px]">map</span>
          <span>Buka Peta Pipa Air</span>
        </button>
      </div>

      {/* Floor Toggle */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center bg-surface-container rounded-lg p-1">
          <button
            type="button"
            onClick={() => {
              setSelectedFloor(1);
              setSelectedRoomId('R2');
            }}
            className={`px-3.5 py-1.5 rounded text-[12px] font-semibold transition-all cursor-pointer ${
              selectedFloor === 1
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Lantai 1 (4 Zona)
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedFloor(2);
              setSelectedRoomId('R5');
            }}
            className={`px-3.5 py-1.5 rounded text-[12px] font-semibold transition-all cursor-pointer ${
              selectedFloor === 2
                ? 'bg-primary-container text-on-primary shadow-sm'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Lantai 2 (Zona Atas)
          </button>
        </div>

        <span className="text-[12px] text-on-surface-variant">
          Ketuk ruangan untuk kontrol lampu &amp; sensor
        </span>
      </div>

      {/* Interactive Spatial Floor Grid + Selected Room Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Visual Room Blueprint */}
        <section className="lg:col-span-7 bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-bold text-on-surface">
              Peta Zona Mikroklimat Lantai {selectedFloor}
            </span>
            <span className="text-[11px] font-mono bg-surface-container px-2 py-0.5 rounded text-on-surface-variant">
              DHT22 + RELAY SYNC
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 bg-surface-container-low p-3.5 rounded-xl">
            {floorRooms.map((room) => {
              const roomRelay = relays.find((rl) => rl.id === room.relayId);
              const isSelected = room.id === activeRoom.id;
              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => setSelectedRoomId(room.id)}
                  className={`p-3.5 rounded-xl text-left transition-all flex flex-col justify-between min-h-[128px] cursor-pointer ${
                    isSelected
                      ? 'bg-primary-container text-on-primary shadow-md'
                      : 'bg-surface-container-lowest text-on-surface shadow-xs hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-bold truncate">{room.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-tertiary/10 text-tertiary'
                      }`}
                    >
                      {room.code}
                    </span>
                  </div>

                  <div className="flex items-baseline gap-3 my-2 tabular-nums">
                    <div>
                      <span className="text-[22px] font-extrabold">{room.temp.toFixed(1)}°</span>
                      <span className="text-[11px] opacity-80 ml-0.5">C</span>
                    </div>
                    <div className="text-[12px] font-semibold opacity-85">
                      RH {room.humidity}%
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px]">
                    <span className="opacity-85">
                      Lampu: <strong>{roomRelay?.isOn ? 'NYALA' : 'MATI'}</strong>
                    </span>
                    <span className="material-symbols-outlined text-[16px]">
                      {roomRelay?.isOn ? 'lightbulb' : 'light_off'}
                    </span>
                  </div>
                </button>
              );
            })}

            {selectedFloor === 1 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSensorId('S03');
                  setActiveTab('peta');
                }}
                className={`col-span-2 p-3 rounded-xl flex items-center justify-between text-left cursor-pointer ${
                  simulationScenario === 'leak'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container-lowest text-on-surface'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[20px]">local_laundry_service</span>
                  <div>
                    <p className="text-[13px] font-bold">Area Cuci &amp; Servis (Node S03)</p>
                    <p className="text-[11px] opacity-85">
                      {simulationScenario === 'leak'
                        ? 'Peringatan kebocoran aktif — ketuk untuk buka Building Health Map'
                        : 'Kondisi lantai kering & katup siap'}
                    </p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
              </button>
            )}
          </div>
        </section>

        {/* Room Inspector & Quick Control */}
        <section className="lg:col-span-5 bg-surface-container-lowest rounded-2xl p-4 shadow-sm flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] font-bold text-primary uppercase">
                Inspeksi Ruangan Terpilih
              </span>
              <h2 className="text-[20px] font-bold text-on-surface">
                {activeRoom.name} ({activeRoom.code})
              </h2>
              <p className="text-[12px] text-on-surface-variant">
                Lantai {activeRoom.floor} · Status Mikroklimat: {activeRoom.status}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-bold">
              {activeRoom.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 tabular-nums">
            <div className="p-3 rounded-xl bg-surface-container-low">
              <span className="text-[11px] text-on-surface-variant">Suhu Udara</span>
              <p className="text-[24px] font-extrabold text-primary mt-0.5">
                {activeRoom.temp.toFixed(1)}°C
              </p>
              <span className="text-[11px] text-tertiary font-semibold">Optimal (24–29°C)</span>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low">
              <span className="text-[11px] text-on-surface-variant">Kelembapan (RH)</span>
              <p className="text-[24px] font-extrabold text-secondary mt-0.5">
                {activeRoom.humidity}%
              </p>
              <span className="text-[11px] text-tertiary font-semibold">Sirkulasi Baik</span>
            </div>
          </div>

          {activeRelay && (
            <div className="p-3.5 rounded-xl bg-surface-container flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-on-surface truncate">{activeRelay.name}</p>
                <p className="text-[11px] text-on-surface-variant">{activeRelay.detail}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleRelay(activeRelay.id)}
                className={`px-4 py-2 rounded-xl text-[12px] font-bold transition-colors cursor-pointer shrink-0 ${
                  activeRelay.isOn
                    ? 'bg-primary-container text-on-primary'
                    : 'bg-surface-container-lowest text-on-surface shadow-xs'
                }`}
              >
                {activeRelay.isOn ? 'Matikan Lampu' : 'Nyalakan Lampu'}
              </button>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('otomasi')}
              className="py-2.5 px-3 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-[12px] font-bold cursor-pointer"
            >
              Semua Saklar Relay
            </button>
            <button
              type="button"
              onClick={() => {
                if (activeRoom.pipeSensorId) {
                  setSelectedSensorId(activeRoom.pipeSensorId);
                }
                setActiveTab('peta');
              }}
              className="py-2.5 px-3 rounded-xl bg-primary-fixed text-on-primary-fixed text-[12px] font-bold cursor-pointer"
            >
              Cek Sensor Pipa
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
