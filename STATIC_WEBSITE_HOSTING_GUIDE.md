# Static Website Hosting Guide for Stars Pricing UI

> **Document Version:** 1.0.0  
> **Target:** Frontend Developers & Cloud Architects  
> **Purpose:** Reference guide for migrating `stars-pricing-ui` from a containerized Nginx setup to serverless **Static Website Hosting**.

---

## 1. Why Static Hosting Works Perfectly for This UI

The `stars-pricing-ui` application is built with **Vue.js 3 + Vite**, which compiles into pure static HTML, JavaScript, CSS, and web fonts in the `dist/` folder:

```text
dist/
├── index.html                           (Single-page entrypoint)
└── assets/
    ├── index-BIWD5P-I.js                (Compiled Vue application code)
    ├── index-dfFkbmcH.css               (Compiled styles & PrimeVue themes)
    └── primeicons-*                     (Web fonts)
```

Because there is **zero server-side code execution** (no Node.js runtime required), this folder can be hosted on any static storage bucket or CDN edge with:
* **Cost:** ~$0.02 – $0.50 / month (virtually free compared to running containers 24/7).
* **Speed:** Instant global CDN edge caching (sub-20ms latency worldwide).
* **Scale:** Auto-scales from 0 to millions of concurrent users with 0 management.

---

## 2. Recommended Options for Static Hosting

### Option 1: Firebase Hosting (GCP Serverless — Recommended & Easiest)
Firebase Hosting is Google Cloud's official developer-friendly static hosting platform.

* **Advantages:**
  * Free automatic SSL certificate (`https://<project-id>.web.app`).
  * Free global SSD CDN.
  * Native SPA routing (rewrites all paths to `/index.html`).
* **Setup:**
  ```bash
  # 1. Install Firebase CLI
  npm install -g firebase-tools

  # 2. Login & Initialize in stars_pricing_ui
  firebase login
  firebase init hosting
  # -> Public directory: dist
  # -> Configure as single-page app: Yes
  # -> Set up automatic builds: Optional (Yes for GitHub Actions)

  # 3. Deploy
  npm run build
  firebase deploy --only hosting
  ```

---

### Option 2: Google Cloud Storage (GCS) + Cloud CDN (Enterprise GCP Standard)
Host the static assets directly in a Google Cloud Storage bucket fronted by Google Cloud CDN and an HTTPS Load Balancer.

* **Architecture:**
  ```text
  User Browser ──► Google Cloud CDN / HTTPS Load Balancer ──► GCS Bucket (gs://stars-pricing-ui)
                         │ (Proxy /api/* calls)
                         ▼
             GKE LoadBalancer / Cloud Run (stars-pricing-api)
  ```
* **Setup:**
  ```bash
  # 1. Create public bucket in GCP
  gsutil mb -l asia-south1 gs://stella-upm-pricing-ui
  gsutil web set -m index.html -e index.html gs://stella-upm-pricing-ui
  gsutil iam ch allUsers:objectViewer gs://stella-upm-pricing-ui

  # 2. Upload compiled dist folder
  gsutil -m rsync -r -d dist/ gs://stella-upm-pricing-ui
  ```

---

### Option 3: GitHub Pages / Cloudflare Pages (Completely Free & Automated via Git)
Deploy directly from your GitHub repository `Premk2409/stars-pricing-ui`:

* In your GitHub repository **Settings > Pages**:
  * Build and deployment: **GitHub Actions**
  * Every commit pushed to `main` automatically deploys your compiled UI to:
    `https://premk2409.github.io/stars-pricing-ui/`

---

## 3. How the Static UI Connects to the Backend API

When switching from Nginx reverse proxy to Static Website Hosting, the browser sends requests directly to the backend API:

1. **Configure API Base URL in `.env.production`:**
   ```properties
   VITE_API_BASE_URL=http://34.14.163.172:8080/api/v1
   ```
2. **CORS (Cross-Origin Resource Sharing):**
   Our Spring Boot backend is already configured with `@CrossOrigin(origins = "*")` on all controllers, so any static website origin is immediately accepted with zero configuration!
