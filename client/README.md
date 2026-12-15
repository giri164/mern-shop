# ShopNest
Extract to a separate folder. With Node 22.17 or compatible, run npm ci then npm run dev -- --mode demo. Use the displayed URL. Demo uses mock data and accepts fictional credentials, e.g. demo@example.com and demo123. Reload resets state.
For live API mode use npm run dev with VITE_API_URL in .env if the backend is not at http://localhost:5000. The backend must allow the actual origin. Login lasts until refresh. Test against your server before merging. Checkout is a placeholder.
To integrate from this folder into your working tree, copy src, index.html and vite.config.js into client after backing up changes. Original pages came from the frontend branch. Keep any more recent changes to your pages. Run npm run build in client and inspect git diff before committing.
