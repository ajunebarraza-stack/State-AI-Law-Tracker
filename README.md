# ⚖️ State AI Law Tracker

A self-updating, searchable tracker for U.S. state artificial intelligence laws — built as a static website you can host for free on GitHub Pages.

---

## Features

- **17+ seed laws** pre-loaded from California, Colorado, Illinois, New York, Texas, Utah, Tennessee, Washington, and Michigan
- **Three tab views**: By State, By Issue Bucket, By Effective Date
- **Live self-update**: On each page load, the site calls the Anthropic API (with web search) to check for newly enacted or advanced AI laws and adds them automatically with a 🆕 badge
- **AI Tool Compliance Checker**: Enter any tool's name and description to get a structured legal compliance report against all tracked laws
- **Full-text search** across all laws
- **No backend required** — pure HTML, CSS, and JavaScript

---

## Files

```
ai-law-tracker/
├── index.html    ← Main page structure
├── style.css     ← Styling and theme
├── script.js     ← All app logic, seed data, and API calls
└── README.md     ← This file
```

---

## How to Download and Deploy to GitHub Pages

### Step 1 — Download the Files

1. In this conversation, download each file individually:
   - Click the download icon on `index.html`, `style.css`, and `script.js`
   - Save all three files into a new folder on your computer called `ai-law-tracker`

### Step 2 — Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in (or create a free account)
2. Click the **+** icon in the top-right corner → **New repository**
3. Name the repository: `ai-law-tracker`
4. Set it to **Public** (required for free GitHub Pages hosting)
5. Do **not** initialize with a README (you already have one)
6. Click **Create repository**

### Step 3 — Upload Your Files

1. On the new empty repository page, click **uploading an existing file**
2. Drag and drop all three files (`index.html`, `style.css`, `script.js`, `README.md`) into the upload area
3. Scroll down and click **Commit changes**

### Step 4 — Enable GitHub Pages

1. In your repository, click the **Settings** tab
2. In the left sidebar, click **Pages**
3. Under **Source**, select **Deploy from a branch**
4. Set the branch to **main** and the folder to **/ (root)**
5. Click **Save**
6. Wait 1–2 minutes, then visit: `https://YOUR-USERNAME.github.io/ai-law-tracker`

---

## Adding Your Anthropic API Key

The site needs an Anthropic API key to:
- **Auto-update** with new laws on each page load
- **Run compliance checks** against your tools

### Where to Get a Key
1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign in or create a free account
3. Click **API Keys** → **Create Key**
4. Copy the key (starts with `sk-ant-`)

### How to Use It

**Option A — Enter it in the modal on page load**  
When you first visit the site, a prompt will appear asking for your API key. Paste it in. Your key is stored only in your browser's `sessionStorage` — it is never saved to any server and clears when you close your browser tab.

**Option B — Enter it in the Compliance Checker tab**  
You can also enter your key directly in the Compliance Checker field on the last tab.

> **Security note**: This key is used solely for calls to `api.anthropic.com`. Because this is a client-side app, anyone who opens their browser dev tools on your deployed site could theoretically see the key you enter. For a production deployment, consider building a simple backend proxy. For demos and personal use, the session-only storage approach here is reasonable.

---

## Customization

### Adding Laws Manually

Open `script.js` and add entries to the `SEED_LAWS` array:

```javascript
{
  id: "state-bill-number",         // unique slug
  name: "Full Official Law Name",
  state: "State Name",
  issue: "Issue Bucket",           // see list below
  effectiveDate: "2026-01-01",     // YYYY-MM-DD format
  status: "Enacted",               // Enacted | Pending | Proposed
  description: "2-4 sentences describing the law's key requirements."
}
```

**Issue Buckets:**
- Automated Decision-Making
- Biometric Data
- Consumer Privacy
- Deepfakes & Synthetic Media
- Employment & HR
- Generative AI
- Healthcare AI
- High-Risk AI Systems
- Transparency & Disclosure
- Other

---

## Disclaimer

This tracker is for informational purposes only and is not legal advice. Laws may be amended, delayed, or preempted after the data in this tracker was last updated. Always consult a qualified attorney for legal guidance specific to your situation.

---

*Built with Claude — Anthropic's AI assistant*
