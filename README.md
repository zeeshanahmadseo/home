# Zeeshan Ahmad – Personal SEO Portfolio Website

Official GitHub Pages-ready portfolio website for **Zeeshan Ahmad – SEO Expert & Consultant (Lahore, Pakistan)** built with semantic HTML5, CSS3, and Vanilla JavaScript.

## Project Structure

```text
zeeshan-ahmad-seo-portfolio/
├── index.html                        # Homepage (Hero, About, Services, Process, Industries, FAQ, Latest Blogs)
├── seo-expert-in-lahore.html         # Dedicated Local & Full-Stack SEO Services Page
├── blog.html                         # Blog Listing Page (Search, Category Filter, Load More + Static Fallback)
├── content.html                      # SEO Content Strategy & Copywriting Services Page
├── contact.html                      # Contact Page (WhatsApp Direct + Formspree Email Integration)
├── privacy-policy.html               # Privacy Policy
├── 404.html                          # Custom 404 Error Page for GitHub Pages
├── blogs.json                        # Central JSON index for managing blog cards, search & filters
├── sitemap.xml                       # XML Sitemap for Google Search Console
├── robots.txt                        # Crawler directives & Sitemap pointer
├── README.md                         # Deployment & Blog Publishing Guide
├── assets/
│   ├── css/
│   │   ├── style.css                 # Full documented stylesheet
│   │   └── style.min.css             # Minified production stylesheet
│   ├── js/
│   │   ├── main.js                   # Full documented Vanilla JavaScript
│   │   └── main.min.js               # Minified production JavaScript
│   └── images/
│       ├── zeeshan-ahmad.png         # Unaltered original personal photograph
│       ├── zeeshan-ahmad.webp        # Optimized WebP version of original photograph
│       ├── og-preview.jpg            # Open Graph social sharing card
│       └── blog/                     # Featured blog post WebP images
└── blog/
    ├── technical-seo-audit-checklist.html
    ├── local-seo-strategy-lahore-businesses.html
    └── optimizing-content-for-ai-search-engines.html
```

## Deploying to GitHub Pages

1. Create a new repository on GitHub (e.g., `zeeshan-ahmad-seo` or `username.github.io`).
2. Upload all files inside `zeeshan-ahmad-seo-portfolio/` so `index.html` sits in the root of the repository.
3. Open **Settings > Pages**, select the `main` branch and `/ (root)` folder, and click **Save**.
4. Once live, replace `https://zeeshanahmadseo.github.io/` in `sitemap.xml`, `robots.txt`, and JSON-LD schema blocks with your live GitHub Pages or custom domain URL.

## How to Publish a New Blog Post

1. Duplicate one of the existing HTML files in `/blog/` (for example, `blog/technical-seo-audit-checklist.html`) and rename it with your new URL slug (e.g., `blog/on-page-seo-guide.html`).
2. Update the `<title>`, `<meta name="description">`, `<link rel="canonical">`, `<h1>`, article body, dates, and `Article` JSON-LD schema inside that new HTML file.
3. Add a matching entry object to `blogs.json` under `"posts"`:
   ```json
   {
     "id": "on-page-seo-guide",
     "title": "Your New Blog Post Title",
     "slug": "on-page-seo-guide",
     "url": "blog/on-page-seo-guide.html",
     "category": "On-Page SEO",
     "publishedDate": "2026-12-01",
     "updatedDate": "2026-12-01",
     "readTime": "6 min read",
     "image": "assets/images/blog/technical-seo-checklist.webp",
     "imageAlt": "Descriptive alt text",
     "excerpt": "Short 1-2 sentence summary shown on the blog card."
   }
   ```
4. Add the new article URL to `sitemap.xml` and push your changes to GitHub.

## Configuring Email Submissions on the Contact Form

- The **"Send Directly via WhatsApp"** button works immediately without any backend configuration.
- To also receive form submissions by email on GitHub Pages, sign up for a free form endpoint at [Formspree](https://formspree.io) and replace `YOUR_FORMSPREE_ID` in `contact.html` (`action="https://formspree.io/f/YOUR_FORMSPREE_ID"`).
