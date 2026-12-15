# Demo部署版實測報告

**46項通過，0項失敗；JavaScript例外0筆、Console錯誤0筆。**

實際使用Chrome測試1440×1100桌面及390×844手機尺寸，模擬GitHub Pages的 /ai-calendar/ 子路徑。所有資源要求均留在本站，外部CDN／API要求0筆，失敗資源0筆。測試使用本機HTTP服務模擬部署環境；部署完成後網站本身不需要該本機服務。

## 逐項檢查

- PASS Repository subpath loads default index.html
- PASS Default mode is isolated Demo
- PASS Development label is visible
- PASS Unconnected API clearly disclosed
- PASS Eight one-click cases available
- PASS No fictional activities added automatically
- PASS All resource paths are relative
- PASS One-click scenario opens original AI card
- PASS No automatic event before Join
- PASS Join inserts correct date/time
- PASS Demo event persists after reload
- PASS Month view shows accepted activity
- PASS Manual edit works
- PASS Search still works
- PASS Manual delete works
- PASS Manual create preserves minute precision
- PASS Year controls support future years
- PASS Month controls work
- PASS Year puzzle has 12 tiles
- PASS Week view remains available
- PASS Reset clears only test state
- PASS Three cards queued
- PASS Ignore does not add activity
- PASS Undo restores ignored suggestion
- PASS Conflict scenario queues two unconfirmed events
- PASS Actual conflict computed
- PASS User can choose to accept conflict
- PASS Same day supports multiple activities
- PASS Duplicate payload produces one suggestion
- PASS Accepted external ID stays deduplicated
- PASS Casual chat produces no card or event
- PASS Next month event lands on exact date
- PASS Cross year early event lands correctly
- PASS Explicit production mode works
- PASS Production has no test scenarios
- PASS Production data stays empty
- PASS Rich demo data explicitly loadable
- PASS Mobile page fits viewport
- PASS All cases remain available on mobile
- PASS Mobile AI card stays on screen
- PASS Mobile grid can reach Sunday
- PASS No CDN or external API requested
- PASS No failed resource requests
- PASS No JavaScript errors
- PASS No console errors
- PASS Actual DevTools console connected

## 範圍

保留原功能並新增八組一鍵Demo案例；未連接正式聊天室或AI API，沒有多人同步。手機是瀏覽器尺寸模擬，尚未實機驗證Safari／Android。部署狀態見DEPLOYMENT_STATUS.md，不以本機測試代替正式上線驗證。

## 公開網站部署後驗證

已在 https://t113ac1028-lgtm.github.io/ai-calendar/ 重跑相同46項互動檢查，全部通過。JavaScript及Console錯誤0、失敗請求0。公開網站截圖以Live_開頭；原有Demo_截圖為本機子路徑測試。手機為390×844瀏覽器模擬，桌面1440×1100。


