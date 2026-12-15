// A/B 組員只需在此設定部署參數。私人 AI 金鑰應留在後端。
window.CalendarConfig = {
  timeZone: null, // null: 使用瀏覽器所在地；無法辨識時預設 Asia/Taipei
  demoBuild: true,
  testMode: new URLSearchParams(location.search).get('mode') !== 'production',
  allowedMessageOrigins: location.protocol === 'https:' || location.protocol === 'http:' ? [location.origin] : [],
  api: { endpoint: '', method: 'GET', pollingInterval: 30000, timeout: 12000 }
};
