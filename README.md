# 軟體工程師作品集

深色終端機風格的個人作品集，純 HTML / CSS / JavaScript，不需要安裝或建置。

- **首頁**：作品輪播（6 秒自動播放、左右按鈕、圓點、鍵盤方向鍵、手機滑動；滑鼠移上去會暫停）
- **作品頁**：點輪播進入，包含概述、重點功能、技術亮點、使用技術、連結，以及上一個／下一個作品
- **關於我**：自我介紹、基本資料、技能、聯絡方式
- 手機版排版、鍵盤操作、尊重「減少動態效果」設定

## 改內容

只要改 `data.js`：

- `SITE`：名字、職稱、一句話介紹、Email（目前是佔位的 `hello@example.com`）、GitHub
- `ABOUT`：自我介紹段落、基本資料、技能
- `PROJECTS`：作品。`cover` 是示意圖種類（`office`、`cards`、`sudoku`、`browser`、`budget`，畫法在 `app.js` 的 `COVERS`）

## 本機預覽

因為用了 ES module，要用小型伺服器開，不能直接雙擊 `index.html`：

```bash
python3 -m http.server 8000
```

然後打開 http://localhost:8000

## 發佈

推到 `main` 後，GitHub Actions（`.github/workflows/deploy.yml`）會自動發佈到 GitHub Pages。
第一次要到 repo 的 **Settings → Pages → Source** 選 **GitHub Actions**。
