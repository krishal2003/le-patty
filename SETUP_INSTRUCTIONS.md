# LE Patty - Setup & Deployment Instructions

Welcome! Here's everything you need to get your LE Patty website running locally on your Mac and deploy it live.

## Step 1: Download & Extract the ZIP File

1. Click the **Download ZIP** button in v0
2. This will download your complete project folder
3. Extract the ZIP file to your desired location
4. Open Terminal and navigate to the project folder:

```bash
cd path/to/your/le-Patty-website
```

## Step 2: Install Dependencies

You need to install the project's dependencies. Choose one method based on what you have installed:

### Option A: Using pnpm (Recommended - fastest)

```bash
pnpm install
```

### Option B: Using npm

```bash
npm install
```

### Option C: Using yarn

```bash
yarn install
```

## Step 3: Run the Development Server

Once dependencies are installed, start the dev server:

```bash
pnpm dev
```

Or if using npm:

```bash
npm run dev
```

You should see output like:

```
> le-Patty@1.0.0 dev
> next dev

  ▲ Next.js 15.x.x
  - Local:        http://localhost:3000
  - Environments: .env.local

✓ Ready in 2.3s
```

## Step 4: View Your Website Locally

1. Open your browser to **http://localhost:3000**
2. You should see the complete LE Patty website with:

   - Home page with all sections
   - Navigation to: Story, Menu, Hours, Find Us pages
   - Deep Red & Gold premium branding
   - Fully responsive design

3. Test all pages:
   - http://localhost:3000 (Home)
   - http://localhost:3000/story (Our Story)
   - http://localhost:3000/menu (Menu)
   - http://localhost:3000/hours (Opening Hours)
   - http://localhost:3000/find-us (Find Us)

## Step 5: Make Changes & Hot Reload

Your website will automatically update when you make changes:

1. Edit any file in the project
2. Save the file (Cmd+S)
3. The browser automatically refreshes with your changes
4. No need to restart the server!

## Step 6: Build for Production

When ready to deploy, create an optimized production build:

```bash
pnpm build
```

This will generate a `.next` folder with optimized code.

## Step 7: Deploy Live (Multiple Options)

### Option A: Deploy to Vercel (Recommended - One Click)

Vercel created this project, so deployment is seamless:

1. Go to https://vercel.com
2. Click **Create new project**
3. Select **Import Git Repository** (or upload your files)
4. Click **Deploy**
5. Your site goes live instantly at `your-project.vercel.app`

### Option B: Deploy with GitHub

1. Push your project to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/le-Patty.git
git push -u origin main
```

2. Go to https://vercel.com
3. Click **Create new project**
4. Select your GitHub repository
5. Click **Deploy**

### Option C: Deploy to Other Platforms

You can also deploy to:

- **Netlify**: https://netlify.com (drag & drop your `.next` folder)
- **AWS Amplify**: https://aws.amazon.com/amplify/
- **Heroku**: https://www.heroku.com/
- **DigitalOcean**: https://www.digitalocean.com/

## Troubleshooting

### Port 3000 Already in Use

If you get "Port 3000 is already in use", run on a different port:

```bash
pnpm dev -p 3001
```

Then visit `http://localhost:3001`

### Module Not Found Error

If you see "Module not found" errors:

```bash
# Delete node_modules and reinstall
rm -rf node_modules
pnpm install
```

### Changes Not Appearing

1. Make sure you saved the file (Cmd+S)
2. Check the browser console (Cmd+Option+J) for errors
3. Try hard refresh (Cmd+Shift+R)
4. Restart the dev server (Ctrl+C to stop, then `pnpm dev` to restart)

## Project Structure

```
le-Patty-website/
├── app/                    # All pages (home, story, menu, hours, find-us)
│   ├── page.tsx           # Home page
│   ├── story/page.tsx     # Our Story page
│   ├── menu/page.tsx      # Menu page
│   ├── hours/page.tsx     # Opening Hours page
│   ├── find-us/page.tsx   # Find Us page
│   ├── layout.tsx         # Root layout with metadata
│   └── globals.css        # Global styles & design tokens
├── components/            # Reusable components
│   ├── navbar.tsx         # Navigation bar
│   ├── hero.tsx           # Hero section
│   ├── burger-showcase.tsx # WOW Factor animated burger
│   ├── featured-items.tsx # Featured burgers
│   ├── testimonials.tsx   # Customer reviews
│   ├── impact-stats.tsx   # Statistics
│   ├── image-grid.tsx     # Image gallery
│   ├── cta-section.tsx    # Call-to-action
│   ├── footer.tsx         # Footer
│   └── ...
├── public/                # Static assets (images, icons)
├── package.json           # Project dependencies
├── tsconfig.json          # TypeScript config
├── next.config.mjs        # Next.js config
└── tailwind.config.ts     # Tailwind CSS config
```

## Key Features Built In

✅ Fully responsive design (mobile, tablet, desktop)
✅ Deep Red (#8B2E2E) + Gold (#D4AF37) premium branding
✅ Animated burger showcase with heat level meter
✅ Interactive menu with category tabs
✅ Customer testimonials section
✅ Image gallery with hover effects
✅ SEO optimized with metadata
✅ Fast performance with Next.js 15
✅ Modern styling with Tailwind CSS
✅ Mobile hamburger navigation
✅ Smooth scroll and animations

## Customization Tips

### Change Colors

Edit `/app/globals.css` and modify the CSS variables:

```css
--background: #8b2e2e; /* Deep Red */
--primary: #d4af37; /* Gold */
--accent: #e8b923; /* Bright Gold */
```

### Update Business Info

- **Hours**: Edit `/app/hours/page.tsx`
- **Menu Items**: Edit `/components/menu-content.tsx`
- **Locations**: Edit `/app/find-us/page.tsx`
- **Contact Info**: Edit `/components/footer.tsx`

### Update Logo

Replace the logo URL in `/components/navbar.tsx` and `/components/footer.tsx`:

```tsx
src = "https://your-image-url-here.png";
```

## Questions or Issues?

1. Check the troubleshooting section above
2. Review Next.js docs: https://nextjs.org/docs
3. Check Vercel documentation: https://vercel.com/docs
4. Browser console errors (Cmd+Option+J on Mac)

## Next Steps

1. Run locally and test all pages
2. Customize business info and colors
3. Add your own images
4. Deploy to Vercel (1-click deployment)
5. Configure custom domain in Vercel settings

**You're all set! Your LE Patty website is ready to impress!** 🍔✨
