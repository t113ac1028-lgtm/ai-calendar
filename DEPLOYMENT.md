# GitHub Pages 部署與更新

## 獨立專案

本目錄只包含可公開的Demo網站與合成測試截圖。請使用名為 **ai-calendar** 的獨立Repository，不要使用聊天室或Unity Repository，也不要把上層工作區、Git歷史、瀏覽器資料或私人檔案拖入。

## 用GitHub Desktop初次發佈

1. 登入自己的GitHub帳號。
2. **File → Add local repository**，選取本目錄 `ai-calendar`。若尚未建立Git紀錄，可從Desktop建立這個獨立Repository；不要選上層Unity資料夾。
3. 確認變更清單只有 `index.html`、`css/`、`js/`、文件與Demo截圖，沒有Unity Assets、密鑰或個人檔案，再提交初始版本。
4. **Publish repository**，名稱使用 `ai-calendar`。若選公開，會公開本目錄的網站原始碼；本交付內容已排除私人資料。若GitHub提示同名Repository已存在，先檢查歸屬與內容，不要覆蓋其他專案。
5. 到這個新Repository的 **Settings → Pages → Build and deployment**，Source選 **Deploy from a branch**，branch選 **main**、folder選 **/ (root)**，按Save。
6. 等Pages部署成功，再使用Settings顯示的網站網址。通常形如 `https://帳號.github.io/ai-calendar/`；只有實際部署成功後才可分享為可操作網址。

GitHub Pages會公開網站內容。請勿把API Key、真實聊天紀錄或真實個人行程提交到此Repository。API預設為空，不會呼叫不存在的Endpoint。

## 後續更新

1. 在GitHub Desktop確認Current repository是 `ai-calendar`，不要在其他組員的Repository操作。
2. 先Fetch／Pull，再修改這個目錄的HTML、CSS或JS；保留 `index.html`、相對路徑與控制元件id。
3. 在瀏覽器確認八組Demo案例、月份切換、加入／忽略及重整保留資料。
4. 在Desktop檢查差異，輸入本次更新說明，Commit到main，再Push origin。
5. 等GitHub Pages的新部署完成；開原網址重新整理確認。若仍顯示舊畫面可強制重新整理，不必重新建立Repository。

新增樣式請使用本地CSS；網站不需要套件安裝或build。API介面修改請與B、C確認，並保持Demo與正式資料區隔離。

## 若需手動完成

若Desktop未登入、發布權限不足或Pages設定頁需要登入，先完成登入／權限操作，再依步驟4～6發佈。沒有成功部署前，不應把預期網址當成已上線網址。

操作流程已對照 [GitHub 官方Pages來源設定說明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
