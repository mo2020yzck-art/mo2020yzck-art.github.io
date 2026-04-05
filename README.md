# leo.chen — Portfolio & Blog

## 快速開始

### 第一步：推上 GitHub
```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/你的帳號/你的帳號.github.io.git
git push -u origin main
```

### 第二步：開啟 GitHub Pages
1. 到 Repository → Settings → Pages
2. Source 選 "GitHub Actions"
3. 等幾分鐘，網站就上線了
4. 網址：`https://你的帳號.github.io`

### 第三步：修改個人資訊
打開 `index.html`，搜尋並替換：
- Email、LinkedIn、GitHub 連結
- 網址 `leochen.dev` → 你的實際網址

---

## 網站結構

```
/
├── index.html                    ← 首頁 Portfolio
├── css/style.css                 ← 樣式（深色主題）
├── js/main.js                    ← 互動功能
├── images/                       ← 圖片（截圖放這裡）
├── blog/
│   ├── index.html                ← 部落格列表（有分類篩選）
│   └── sample-post/index.html    ← 範例文章（也是模板）
├── projects/
│   ├── automation/index.html     ← Tier 1: 自動化產線
│   ├── dashboard/index.html      ← Tier 1: 用戶儀表板
│   └── push-spec/index.html      ← Tier 1: 通知規格台
├── .github/workflows/deploy.yml  ← 自動部署
└── README.md                     ← 本文件
```

---

## 如何新增部落格文章

1. 在 `blog/` 底下建一個新資料夾（英文，如 `my-sql-journey`）
2. 複製 `blog/sample-post/index.html` 到新資料夾
3. 修改標題、日期、內容
4. 在 `blog/index.html` 新增一個連結：
```html
<a href="/blog/my-sql-journey/" class="blog-list-item" data-cat="data">
  <div class="blog-list-date">2026-04-15 · Data Analytics</div>
  <h2 class="blog-list-title">My SQL Learning Journey<br>我的 SQL 學習之旅</h2>
  <p class="blog-list-excerpt">摘要...</p>
  <div class="blog-list-tags"><span>SQL</span><span>Learning</span></div>
</a>
```
5. `data-cat` 選項：`data` / `startup` / `australia` / `life`
6. 推上 GitHub 就自動上線

## 如何新增專案

1. 在 `projects/` 底下建資料夾
2. 複製任一現有專案的 `index.html` 當模板
3. 改內容、加截圖
4. 在首頁 `index.html` 的 projects-grid 加一張卡片

## 部落格分類

| data-cat | 顯示名稱 | 內容 |
|----------|---------|------|
| data | Data 數據 | SQL、Power BI、數據分析 |
| startup | Startup 新創 | 工作心得、產品思維 |
| australia | Australia 澳洲 | 留學準備、簽證、生活 |
| life | Life 生活 | 旅遊、創業想法、生活 |

## 自訂顏色
修改 `css/style.css` 最上面的 `:root`：
```css
--accent:#3B82F6;       /* 主色（藍） */
--accent-hover:#60A5FA; /* 主色懸停 */
--green:#22C55E;        /* 狀態燈（綠） */
```

## 綁定自訂域名（選配）
1. 在根目錄建 `CNAME` 檔案，內容是你的域名
2. DNS 設定 CNAME 指向 `你的帳號.github.io`
3. Settings → Pages → Custom domain 填入域名
