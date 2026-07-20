import mqtt from 'mqtt';

let client = null;
let currentOnMessage = null; // Biến trung gian lưu trữ callback mới nhất

export function connectMqtt(userId, onMessage) {
  // Cập nhật lại callback mới nhất mỗi lần hàm này được gọi
  currentOnMessage = onMessage;

  if (client) {
    console.log('[MQTT] Đã tồn tại kết nối, cập nhật lại dữ liệu lắng nghe.');
    return client;
  }

  const clientId = `web_client_${userId}_${Math.random().toString(16).substring(2, 10)}`;

  client = mqtt.connect('ws://localhost:8083/mqtt', {
    reconnectPeriod: 3000,
    clientId: clientId,
    clean: true,
  });

  client.on('connect', () => {
    console.log('[MQTT] Connected thành công với ID:', userId);
    const topic = `notification/user/${userId}`;
    client.subscribe(topic, (err) => {
      if (err) console.error('[MQTT] Subscribe lỗi:', err);
      else console.log('[MQTT] Đã đăng ký thành công topic:', topic);
    });
  });

  // Tách sự kiện message để chạy qua biến trung gian currentOnMessage luôn mới
  client.on('message', (topic, payload) => {
    try {
      const rawString = payload.toString();
      console.log(`[MQTT] Có tin nhắn từ [${topic}]:`, rawString);
      
      const data = JSON.parse(rawString);
      if (currentOnMessage) {
        currentOnMessage(data);
      }
    } catch (e) {
      console.error('[MQTT] Lỗi bóc tách JSON:', e);
    }
  });

  client.on('error', (err) => {
    console.error('[MQTT] Lỗi kết nối:', err);
  });

  return client;
}

export function disconnectMqtt() {
  if (client) {
    client.end();
    console.log('[MQTT] Đã ngắt kết nối.');
    client = null;
    currentOnMessage = null;
  }
}