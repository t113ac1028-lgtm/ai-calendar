> 此部署版本首頁預設為開發測試版Demo；使用 ?mode=production 或資料區選單才會切換至正式資料。

# A／B／C 組員串接文件

## 資料契約（C／B）

接收單一物件、陣列、`{"events":[...]}`，或其JSON字串；`null`及空陣列視為無資料。

```json
{
  "id": "event_001",
  "messageId": "msg_001",
  "isImportant": true,
  "title": "小組專題討論",
  "date": "2032-01-03",
  "time": "15:30",
  "endTime": "16:15",
  "description": "確認開發進度及工作分配",
  "source": "專題小組聊天室",
  "colorKey": "neonGreen"
}
```

|欄位|規則|
|---|---|
|id|重要事件必填、穩定且不可為空的字串，上限128字元|
|messageId|選填，若提供則為非空字串，上限128字元；與id都會用來去重|
|isImportant|必須是布林值。false不顯示通知；不得傳字串 `"true"`|
|title|重要事件必填，非空字串，上限500字|
|date|有效YYYY-MM-DD，支援0100～9999年；缺少時只提示補齊，不推測日期；無效日期拒收|
|time|HH:mm，00:00～23:59；缺少或格式錯誤時要求使用者確認，不能直接加入|
|endTime|選填HH:mm；未提供時暫估1小時，卡片標示預估並允許修改|
|endDate|選填YYYY-MM-DD；有明確跨日結束時間時必須提供。結束必須晚於開始，最長48小時|
|description|選填字串，上限10000字|
|source|選填字串，上限500字|
|colorKey|neonGreen、magenta、electricBlue、brightYellow、mintGreen、coralRed、slateGray；無效或省略採neonGreen|

同一 messageId 目前按需求視為同一則建議，不能用相同 messageId 傳同一聊天訊息抽出的多個獨立活動。若 C 需要一個訊息產生多個事件，請共同改定識別規則，例如保留sourceMessageId並給每則建議獨立messageId。ID為精確字串比較，不會自動更新相同ID的已存在事件。

輸入上限為每份JSON二百萬字元、每批1000筆。合法批次中的無效項目逐筆拒收，其他合法項目照常排隊；JSON語法錯誤整份拒收。沒有日期／時間的建議可以忽略、補齊或復原，但不能在未確認前新增。

轉換由 `CalendarReceiver.normalize()` 與 `toEvent()` 集中處理：15:30 → startHour 15.5，16:15結束 → duration 0.75，內部ID為 `ai:` 加外部ID。描述、來源、messageId與externalId會隨事件儲存；同日允許多活動。

## 同頁直接傳入（A／B）

在行事曆載入完成後呼叫：

```javascript
const result = window.receiveAIEvent({
  id: 'event_001', messageId: 'msg_001', isImportant: true,
  title: '小組專題討論', date: '2032-01-03', time: '15:30',
  endTime: '16:15', description: '確認開發進度', source: '專題小組聊天室'
});
// 批次：window.receiveAIEvents(arrayOrEnvelopeOrJsonString)
console.log(result);
```

同步回傳 `{received, queued, duplicates, unimportant, rejected, errors}`。`queued`代表等待使用者確認，**不代表已新增行程**。

可監聽 `calendar:receive`（detail為上述結果）與 `calendar:api-status`（detail含status/message）。接收器不負責呼叫AI或分析聊天訊息。

## iframe 嵌入（A）

```html
<iframe id="routine-calendar"
  src="https://CALENDAR_OWNER.github.io/CALENDAR_REPO/"
  title="Daily Routine 行事曆"
  style="width:100%;height:900px;border:0"></iframe>
```

先編輯行事曆的 `js/config.js`，把正式聊天室的 **完整origin** 加入 `allowedMessageOrigins`，例如 `https://CHAT_OWNER.github.io`。GitHub Pages的Repository名稱是路徑，不是origin。預設只允許同origin父頁；無法驗證來源的 `null` origin 不接受。

```javascript
const iframe = document.getElementById('routine-calendar');
const calendarOrigin = 'https://CALENDAR_OWNER.github.io';
iframe.addEventListener('load', () => {
  iframe.contentWindow.postMessage({
    type: 'daily-routine.ai-events',
    version: 1,
    requestId: 'chat-delivery-001',
    payload: { events: [ /* 上述事件物件 */ ] }
  }, calendarOrigin);
});

window.addEventListener('message', event => {
  if (event.origin !== calendarOrigin || event.source !== iframe.contentWindow) return;
  if (event.data?.type !== 'daily-routine.ai-result' || event.data.version !== 1) return;
  console.log(event.data.requestId, event.data.result);
});
```

接收端同時檢查 `event.origin`、`event.source === window.parent`、type、version與requestId（字串，上限128字），只對已驗證的來源回覆。不要使用 `targetOrigin: '*'`。跨來源父頁不可直接存取子頁的receiveAIEvent，應使用上述postMessage。

若自行加iframe sandbox，必須讓行事曆能執行腳本、保有可辨識origin及使用儲存；`null` origin會被拒收。相同origin的父子頁不應把sandbox當作互不信任內容的安全界線。正式網站的CSP／frame-ancestors／X-Frame-Options也須允許團隊預定的嵌入方式；本專案不會自行變更其他網站設定。

## API 接收（B）

`js/config.js` 的endpoint預設空白。未設定時不會輪詢，也不會對虛構網址發送請求。可在初始化後設定：

```javascript
CalendarAPI.configure({
  endpoint: 'https://YOUR_BACKEND.example/calendar/suggestions',
  method: 'GET',
  pollingInterval: 30000,
  timeout: 12000,
  headers: { Accept: 'application/json' },
  credentials: 'omit',
  extractEvents: response => response.events
});
await CalendarAPI.requestOnce();  // 單次
CalendarAPI.start();             // 明確開始定期接收，完成一輪後才排下一輪
CalendarAPI.stop();              // 停止輪詢並取消目前請求
```

支援method、headers、body、credentials，以及可選 `authentication: async () => ({Authorization: ...})`。此callback僅供B依既有登入工作階段取得短效授權標頭，程式不會把標頭或密鑰儲存到localStorage。**不要把AI API Key、長效私人Token或帳密放進config、HTML或GitHub。** 前端檔案皆可被訪客讀取；AI分析與私鑰應留在B/C後端。

若採Cookie認證，B需設定credentials與對應CORS規則；若使用跨origin，B必須允許行事曆實際origin、方法與標頭，並處理需要的OPTIONS預檢。帶憑證時不可用萬用origin。CORS由API伺服器決定，前端不能替B解除限制。

GET只是目前提供的可用方案。改成SSE／WebSocket時，可由B建立連線後把解出的資料傳給 `CalendarAPI.deliver(data)` 或 `receiveAIEvents(data)`，通知與儲存層不需要改寫。尚未提供內建SSE／WebSocket重連器、分頁／游標或伺服器確認協定，這些由B依正式契約整合。

狀態包含test、unconfigured、configured、connecting、connected、failed，UI分別顯示測試模式、尚未設定、已設定未連線、連線中、已連線、連線失敗。測試畫面中的「已連線」僅代表當次模擬HTTP適配器成功，資料區仍清楚標示測試；本次沒有正式Endpoint。

## 儲存與同步（B）

- 正式：`ai_calendar_demo_v1_production`
- 測試：`ai_calendar_demo_v1_test`

單一JSON包含events、processed、pending、undo、preferences。活動及通知處理狀態在同一份儲存交易內寫入；寫入失敗會保留操作前狀態並顯示錯誤。待處理建議與最近復原記錄可跨重新整理保留，尚未提交的表單草稿不保證保留。

`CalendarStorage.setAdapter({load,save})` 保留替換介面。`load()` 同步回傳JSON字串、資料物件或null；`save(serializedJSON)` 同步儲存，失敗須throw。未來若使用非同步後端，請由B提供本地快取與同步流程，或改成明確的非同步交易，不要把未await的fetch當作已成功儲存。

同origin的瀏覽器分頁共享localStorage，但目前沒有多寫入者衝突合併；不同裝置、不同origin及多人不會自動同步。切換時區不會改寫已存活動的牆鐘時間；若C/B要傳UTC事件，請先共同訂定offset與轉換規則。

## 尚待確認

A：正式聊天室origin、iframe尺寸、部署位置與有無sandbox/CSP限制。

B：Endpoint、方法、認證、回傳封裝、CORS、游標、輪詢或推送方式、事件更新／刪除與後端同步規則。

C：最終欄位、messageId是否一對多、時間缺漏與跨日判定、時區／UTC資料契約。

D/E：本專案為可直接使用的靜態前端；視覺微調請保留id及接收介面，不需要重新製作聊天室。

