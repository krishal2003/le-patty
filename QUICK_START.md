# LE Patty - Quick Start Guide

## Download → Run → Done ✓

This is the fastest way to get your website running on your Mac.

---

## Step 1: Download (60 seconds)

1. Click the **three dots (⋯)** in the top right of v0
2. Click **"Download ZIP"**
3. Wait for download to complete
4. The file `project.zip` will be in your Downloads folder

---

## Step 2: Extract & Open (30 seconds)

```bash
# Double-click project.zip to extract
# Or in Terminal:
cd ~/Downloads
unzip project.zip
cd le-Patty-website  # or whatever folder name it created
```

---

## Step 3: Install Dependencies (2 minutes)

Open Terminal and run:

```bash
pnpm install
```

**Don't have pnpm?** Use npm instead:

```bash
npm install
```

---

## Step 4: Start Your Server (10 seconds)

```bash
pnpm dev
```

You should see:

```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
✓ Ready in 2.3s
```

---

## Step 5: View Your Website (5 seconds)

Open your browser and go to:

```
http://localhost:3000
```

**That's it!** 🎉

Your complete LE Patty website is now running locally with:

- ✅ Home page with animated burger showcase
- ✅ Our Story page
- ✅ Menu page with interactive categories
- ✅ Opening Hours page
- ✅ Find Us/Locations page
- ✅ Full navigation
- ✅ Deep Red + Gold premium branding
- ✅ Fully responsive design

---

## Test the Website

Visit these URLs to see all pages:

- **Home**: http://localhost:3000
- **Our Story**: http://localhost:3000/story
- **Menu**: http://localhost:3000/menu
- **Hours**: http://localhost:3000/hours
- **Find Us**: http://localhost:3000/find-us

---

## Make Changes & See Updates

1. Open any file in a code editor (VS Code, Sublime, etc.)
2. Make changes
3. Save the file (Cmd+S)
4. Your browser automatically refreshes!

No need to restart the server - it's **hot reload magic**. ✨

---

## Deploy Live (Pick One)

### Option A: Vercel (1-click, Recommended)

```bash
# Build first
pnpm build

# Then upload the entire folder to:
https://vercel.com
```

Or connect your GitHub repo to Vercel and it deploys automatically.

### Option B: Netlify (Drag & Drop)

1. Go to netlify.com
2. Drag entire folder onto the page
3. Done! Your site is live.

### Option C: Keep Running on Your Mac

```bash
# Build for production
pnpm build

# Start production server
pnpm start

# Keep Terminal window open
```

Your site runs on `http://localhost:3000` (or port you specify)

---

## Stop the Server

Press **Ctrl+C** in Terminal

```bash
$ pnpm dev
# ... running ...
^C  # ← Press this to stop
$   # ← Back to command prompt
```

---

## Restart the Server

```bash
pnpm dev
```

---

## Useful Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Run production build locally
pnpm start

# Clear cache and reinstall
rm -rf node_modules
pnpm install
```

---

## Troubleshooting

### "Port 3000 already in use"

```bash
pnpm dev -p 3001
# Then visit http://localhost:3001
```

### "pnpm command not found"

```bash
npm install -g pnpm
# Then try: pnpm dev
```

### "Module not found" errors

```bash
rm -rf node_modules
pnpm install
pnpm dev
```

### Website looks broken/white screen

1. Check Terminal for errors
2. Press **Cmd+Shift+R** (hard refresh browser)
3. Restart: `Ctrl+C` then `pnpm dev`

---

## File Structure

```
your-project/
├── app/                    # Pages
│   ├── page.tsx           # Home
│   ├── story/page.tsx     # Story
│   ├── menu/page.tsx      # Menu
│   ├── hours/page.tsx     # Hours
│   ├── find-us/page.tsx   # Find Us
│   ├── layout.tsx         # Layout/Navbar
│   └── globals.css        # Styles
├── components/            # Reusable components
├── package.json           # Dependencies
└── SETUP_INSTRUCTIONS.md  # Detailed guide
```

---

## Edit Content Quickly

### Change Business Info

**Phone Number** - `components/footer.tsx`

```tsx
<a href="tel:+1234567890">+1 (234) 567-890</a>
↓
<a href="tel:+15551234567">+1 (555) 123-4567</a>
```

**Address** - `app/find-us/page.tsx`

```tsx
address: '123 Main Street, Burger City, BC 12345'
↓
address: 'Your Address Here'
```

**Hours** - `app/hours/page.tsx`

```tsx
hours: 'Mon - Thu: 11am - 10pm'
↓
hours: 'Mon - Thu: 10am - 11pm'
```

**Menu Item Price** - `components/menu-content.tsx`

```tsx
price: '$18.99'
↓
price: '$16.99'
```

---

## Edit Colors

Edit `app/globals.css`:

```css
:root {
  --background: #8b2e2e; /* Background color */
  --primary: #d4af37; /* Gold accent */
  --accent: #e8b923; /* Bright gold */
}
```

Save and see changes instantly!

---

## Edit Logo & Images

Replace image URLs in:

- `components/navbar.tsx` - Top logo
- `components/footer.tsx` - Bottom logo
- `app/story/page.tsx` - Story images

---

## Questions?

1. **For setup issues**: Read `SETUP_INSTRUCTIONS.md`
2. **For design details**: Read `FINAL_PRODUCT_SUMMARY.md`
3. **For WOW factor**: Read `WOW_FACTOR_DETAILS.md`
4. **For code help**: Check Next.js docs: https://nextjs.org/docs

---

## You're All Set! 🚀

Your LE Patty website is ready to impress.

Download → Install → Run → Deploy

That's it!

**Enjoy your premium burger website!** 🍔✨
