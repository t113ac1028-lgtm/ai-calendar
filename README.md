# AI Calendar — 開發測試版 Demo

公開互動網站：https://t113ac1028-lgtm.github.io/ai-calendar/

Repository：https://github.com/t113ac1028-lgtm/ai-calendar

純 HTML/CSS/JavaScript 互動測試網站。首頁為 `index.html`，CSS、JavaScript與截圖使用相對路徑；無需Unity、WebGL、Node、CDN或本機伺服器即可部署在GitHub Pages上執行。

保留 Daily Routine 原有白底黑框、螢光貼紙、月份卡夾及年度拼圖設計。

## 組員一鍵體驗

首頁預設使用獨立Demo測試資料區。直接點八組案例：單筆會議、三筆通知、同日多筆、時間衝突、跨月份、跨年凌晨、重複事件、一般閒聊。**不需要輸入JSON**。

收到建議不會直接新增活動：檢查右下卡片，再按加入或忽略。衝突案例有兩張卡片：先加入第一張，再檢查第二張的真實衝突提示。每次按案例按鈕代表一批新的模擬分析結果；重複案例會在同一批傳入相同穩定ID兩次，只接受一次。

「重設測試資料（清空）」會清除Demo活動、通知及處理紀錄；「載入原始豐富範例」可手動載入原始示範排程。重新整理後資料保留。手機週／月格線保留原設計，可左右滑動查看週末。

如需檢查正式資料區，可用頁首選單切換，或開啟 `?mode=production`。Demo與正式資料分別使用 `ai_calendar_demo_v1_test`、`ai_calendar_demo_v1_production`，互不混用。沒有預先放入任何真實使用者行程。

## 已完成

- 月份與年份切換、Today、週／月／年度回顧、月份卡夾與動畫。
- 手動新增、編輯、刪除、搜尋、分鐘精度、凌晨與跨日活動。
- 單筆／多筆JSON資料接收、轉換、驗證及安全文字顯示。
- AI建議卡片、佇列、加入／忽略／復原、去重與實際時段衝突。
- localStorage持久化、獨立Demo資料區、重設測試資料。
- Fetch接收適配器、連線狀態及有來源檢查的iframe postMessage。

## 尚未串接

正式聊天室、AI分析服務、正式API、多人／跨裝置同步尚未完成。Demo不會呼叫真實AI API，不含API Key。localStorage僅在目前瀏覽器及對應網站來源生效；不同組員的活動不會互相同步。

## 檔案

`index.html` 為首頁；`css/` 為原設計與Demo控制樣式；`js/` 為原有資料／視圖模組及一鍵Demo入口 `demo-launcher.js`。`DevelopmentScreenshots/` 為實際桌面／手機截圖及測試結果，沒有瀏覽器個人資料或Unity內容。

部署與更新見 [DEPLOYMENT.md](DEPLOYMENT.md)，組員介面契約見 [INTEGRATION.md](INTEGRATION.md)，實測結果見 [TEST_REPORT.md](TEST_REPORT.md)，圖片見 [截圖圖庫](DevelopmentScreenshots/index.html)。

## 限制

支援0100～9999年；既有2026～2028節日字典原樣保留，未另更新未來國定假日。最長活動48小時；日期時間是日曆牆鐘時間，沒有跨時區換算或重複排程。手機畫面以Chrome 390×844模擬，尚未實機驗證iOS Safari／Android。原專案與其他組員的Repository不在此獨立網站內。
