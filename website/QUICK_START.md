# Quick Start - Landing Page

## ✅ Files Are Ready!

The landing page is now properly configured:
- `index.html` → React landing page (Vite entry point)
- `dashboard.html` → Original vanilla JS dashboard

## 🚀 To See the Landing Page:

1. **Make sure you're in the website directory:**
```bash
cd website
```

2. **Install dependencies (if not already done):**
```bash
pnpm install
```

3. **Start the Vite dev server:**
```bash
pnpm dev
```

4. **Open your browser:**
```
http://localhost:3000
```

You should now see the beautiful landing page with:
- ✨ Animated background boxes
- 📊 Interactive charts
- 📈 Real-time stats
- 🎨 Modern UI/UX

## 📝 Notes:

- The landing page runs on **port 3000** (Vite dev server)
- The dashboard is still available at `dashboard.html` (can be served separately)
- The landing page includes navigation links to the dashboard

## 🔧 Troubleshooting:

If you see a blank page:
1. Check the browser console for errors
2. Make sure `pnpm install` completed successfully
3. Verify Node.js version is v20 (as per project requirements)
4. Check that the Vite server started without errors

If you see "Cannot find module" errors:
- Run `pnpm install` again
- Delete `node_modules` and `pnpm-lock.yaml`, then run `pnpm install`

