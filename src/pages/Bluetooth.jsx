import React from 'react';

const Bluetooth = () => {
  const connect = async () => {
    try {
      const device = await navigator.bluetooth.requestDevice({
        filters: [{ namePrefix: 'Q520' }],
        optionalServices: ['battery_service']
      });

      const server = await device.gatt.connect();
      alert(`✅ Q520 연결 성공: ${device.name}`);
    } catch (err) {
      alert('❌ 연결 실패: ' + err.message);
    }
  };

  return (
    <div style={{ padding: 40, textAlign: 'center' }}>
      <h2>Q520 Bluetooth 연결 테스트</h2>
      <button onClick={connect} style={{ padding: 12, fontSize: 16 }}>
        Q520 연결 시도
      </button>
    </div>
  );
};

export default Bluetooth;
