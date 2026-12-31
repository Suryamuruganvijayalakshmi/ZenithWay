# ZenithWay Technologies — Off-Site SEO & Launch Action Kit

Everything that can be done in code is already live in this repository and pushed to `main`.
Complete the account-gated actions below to get **`zenithway.online`** indexed in Google/Bing and maximize ranking for **“ZenithWay Technologies”**.

---

## 1. Cloudflare Dashboard — Fix Redirects & `www` (Critical)

### A. Redirect `signbridge.click` → `https://zenithway.online/` (301)
Currently `https://signbridge.click/` still returns `200`. Create a **Redirect Rule** on the `signbridge.click` zone:
- **Rules → Redirect Rules → Create rule**
- **Name:** `Redirect signbridge.click to zenithway.online`
- **If incoming requests match:** Custom filter expression:
  ```
  (http.host eq "signbridge.click" or http.host eq "www.signbridge.click")
  ```
- **Then:** Dynamic redirect — **Status code `301`**, **Preserve query string: ON**:
  ```
  concat("https://zenithway.online", http.request.uri.path)
  ```
- *(Keep `poll.signbridge.click` excluded so LostPoll stays live!)*

### B. Fix `https://www.zenithway.online/` (currently HTTP `522`)
On the `zenithway.online` zone:
- Ensure `www` has a **proxied (orange cloud) AAAA record** pointing to `100::` (placeholder for Redirect Rules), OR attach `www.zenithway.online` as a Worker Custom Domain.
- Add a **Redirect Rule**:
  - **If:** `(http.host eq "www.zenithway.online")`
  - **Then:** Dynamic `301` → `concat("https://zenithway.online", http.request.uri.path)` (Preserve query string: ON)

---

## 2. Google Search Console (Gets You Indexed)

1. Open <https://search.google.com/search-console> → **Add property** → **Domain** → `zenithway.online`.
2. Add the **DNS TXT** record in Cloudflare DNS and click **Verify**.
3. Go to **Sitemaps** → submit:
   ```
   https://zenithway.online/sitemap.xml
   ```
4. Use **URL Inspection → Test Live URL → Request Indexing** for:
   - `https://zenithway.online/`
   - `https://zenithway.online/products/`
   - `https://zenithway.online/products/nfc-smart-card/`
   - `https://zenithway.online/products/farmcargo/`
   - `https://zenithway.online/products/toolsaga/`
   - `https://zenithway.online/products/lostpoll/`
   - `https://zenithway.online/about/`
   - `https://zenithway.online/contact/`
5. Once `signbridge.click` returns 301, open the `signbridge.click` property in Search Console → **Settings → Change of address** → select `zenithway.online`.

---

## 3. Bing Webmaster Tools

1. Open <https://www.bing.com/webmasters>.
2. Choose **Import from Google Search Console** (fastest) or verify `zenithway.online` via DNS TXT.
3. Submit sitemap: `https://zenithway.online/sitemap.xml`.

---

## 4. Google Business Profile (Top-of-Page Brand Panel)

Create or claim your listing with the **exact same verified details** shown on the website:
- **Business name:** `ZenithWay Technologies`
- **Primary category:** Software company *(secondary: Website designer / Technology consultant, if applicable)*
- **Address:** `188/2, Kokkarayanpettai, Pappalayam, Erode`
- **Phone:** `9715915555` (secondary: `9842253267`)
- **Website:** `https://zenithway.online/`
- **Description:**
  > ZenithWay Technologies (formerly SignBridge) is a software engineering and AI startup based in Erode. We build NFC Smart Cards, FarmCargo agricultural procurement intelligence, ToolSaga, LostPoll, cloud platforms, and IoT systems. Your path to what’s next.

---

## 5. Backlink Snippet for Your Other Live Sites

Paste this clean footer link on **ToolSaga** (`toolsaga.in`), **LostPoll** (`poll.signbridge.click`), and **EcoClamp** (`ecoclamp.vercel.app`):

```html
<p>
  Built by
  <a href="https://zenithway.online/" rel="noopener">ZenithWay Technologies</a>
</p>
```

*(On **LostPoll**, also replace `"by SignBridge"` in the title/loader with `"by ZenithWay Technologies"`.)*

---

## 6. Social & GitHub Profile Alignment

Update every profile to show **exact consistent branding** pointing to `https://zenithway.online/`:
- **LinkedIn** (`https://www.linkedin.com/company/zenithway`): Confirm company name is **ZenithWay Technologies**, tagline **“Your path to what’s next.”**, website `https://zenithway.online/`, location **Erode**.
- **Instagram** (`https://www.instagram.com/zenithway.solutions`): Confirm bio line `ZenithWay Technologies (formerly SignBridge) — Software, AI, Cloud & IoT` and link `https://zenithway.online/`.
- **GitHub** (`https://github.com/Suryamuruganvijayalakshmi/ZenithWay`): Set repo **Website** to `https://zenithway.online/` and add description matching the site.
