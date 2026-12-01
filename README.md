# Phillips Network Solutions

Next.js (App Router, TypeScript) site, statically exported and hosted on Firebase Hosting.

## Develop
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy to Firebase Hosting
1. Create a project at https://console.firebase.google.com
2. Put its ID in `.firebaserc` (replace `your-firebase-project-id`)
3. Then:
```bash
npm install -g firebase-tools
firebase login
npm run deploy     # = next build (-> ./out) + firebase deploy --only hosting
```

`next.config.mjs` sets `output: "export"`, so `next build` writes static files to `out/`,
which `firebase.json` serves. To connect your domain, use Hosting → Add custom domain.

## Structure
- `app/` – layout (fonts, metadata), page, global CSS, favicon
- `components/` – Header, Hero, Stats, Services, About, Contact
