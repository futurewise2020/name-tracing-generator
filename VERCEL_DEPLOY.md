# Vercel Deployment Guide

Your code is now on GitHub. Follow these steps to deploy your site to the world.

## 1. Import Project to Vercel

1. Log in to [Vercel Dashboard](https://vercel.com/dashboard).
2. Click **"Add New..."** -> **"Project"**.
3. In the "Import Git Repository" section, find `NameTrackPro2` (or `name-tracing-generator`) and click **Import**.

## 2. Configure Environment Variables (CRITICAL)

Before clicking "Deploy", you must expand the **"Environment Variables"** section and add the following keys. 

**Copy these values exactly from your local setup:**

| Key | Value | Description |
|-----|-------|-------------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-project-name.vercel.app` | The URL of your deployed site. (Update this after deployment if needed) |
| `GUMROAD_ID_TEACHER` | `zqokr` | Your Gumroad Product ID (found in `.env.local`) |
| `GUMROAD_ACCESS_TOKEN` | *(Your Secret Token)* | **Do not share.** Copy this from your local `.env.local` file. |

> **Note:** If you don't add these now, the license verification will fail (Error 500).

## 3. Deploy

1. Click **Deploy**.
2. Wait for the build to complete (usually 1-2 minutes).
3. Once deployed, you will see a screenshot of your app. Click it to visit your live site!

## 4. Post-Deployment Check

1. Visit your new URL (e.g., `https://nametrackpro.vercel.app`).
2. Test the "Enter License" feature with your Gumroad key.
3. If it fails, check the Vercel **Logs** tab for errors.

## Troubleshooting

- **500 Internal Server Error:** Usually means `GUMROAD_ACCESS_TOKEN` is missing or invalid in Vercel settings.
- **Changes not showing?** Any time you push code to GitHub (`git push`), Vercel will automatically re-deploy your site.
