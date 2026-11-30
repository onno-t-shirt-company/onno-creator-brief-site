# brief.onno.com — design rules

## What this site is
brief.onno.com is where ONNO briefs outside creators (Instagram, TikTok) and ad agencies on the ads we need. It is the first thing a creator sees from ONNO. It must make them glad to work with us and make it easy to learn what we need.

## The standard
- Beautiful first. This is a premium brand's front door. Jack: "It's not just business. It's art." Small visual details matter.
- Calm, confident, editorial. Generous white space. Large, high-quality imagery. No clutter, no stock-template look.
- Easy to read for a tired person at 3am: short sections, one idea per paragraph, clear headings.
- Large type. Body text at least 18px on desktop, 17px on mobile. Never small grey text.
- Fast. Static pages. No login, no database in version 1.
- Mobile first: most creators will open this on a phone from a DM.

## Brand
- Name: ONNO (always all caps). Tagline marks: "Good T-Shirts for the World®", "Made to Move®".
- Premium, fabric-first apparel since 2006, Boulder, Colorado: bamboo, hemp, beechwood, organic cotton, pima cotton.
- Never show discounts, coupon codes or promo language. ONNO never discounts.

## Content
- All page copy lives in content files (Markdown), not inside components, so copy can change without touching code.
- Do not invent ONNO facts, rates, claims or rules. Jack supplies the content. Use clearly marked placeholders until then.

## Repository rules
- Names say plainly what a thing is.
- Every change goes through a pull request. Claude reviews the full diff. Jack approves every merge to main.
- No credentials in code or in any file. Environment variable names only.
