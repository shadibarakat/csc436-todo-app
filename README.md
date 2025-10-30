# Fixed To-Do React App (Cleaned)

This is a cleaned, flattened Create React App suitable for GitHub + Netlify.

## What I fixed
- Flattened app to repository root (no nested subfolders).
- Removed any `node_modules`/`build` from source control.
- Added `public/_redirects` for SPA routing on Netlify.
- Added a proper `.gitignore`.
- Kept only: `src/`, `public/`, `package.json`, `package-lock.json`.

## Run locally
```
npm install
npm start
```

## Netlify
- Build command: `npm run build`
- Publish directory: `build`
