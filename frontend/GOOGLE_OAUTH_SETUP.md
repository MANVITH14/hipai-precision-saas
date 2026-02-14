# Google OAuth Setup for HipAI

This guide walks you through configuring Google Sign-In for the HipAI application.

## 1. Create Google Cloud Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to **APIs & Services** → **Credentials**
4. Click **Create Credentials** → **OAuth client ID**
5. If prompted, configure the **OAuth consent screen**:
   - Choose **External** (for testing) or **Internal** (for organization only)
   - Fill in App name: `HipAI`
   - Add support email
   - Add your email as test user (if using External)
6. For **Application type**, select **Web application**
7. Enter a **Name** (e.g., `HipAI Web Client`)
8. Under **Authorized JavaScript origins**, add:
   - `http://localhost:3000`
   - `http://localhost:3001`
   - `http://localhost:5173`
   - Your production URL (e.g., `https://your-app.vercel.app`)
9. Under **Authorized redirect URIs**, add the same URLs (required for some OAuth flows)
10. Click **Create**
11. Copy the **Client ID** (ends with `.apps.googleusercontent.com`)

## 2. Where to Place the Client ID

Create a `.env` file in the `frontend/` directory:

```
VITE_GOOGLE_CLIENT_ID=your_client_id_here.apps.googleusercontent.com
```

**Important:** The `VITE_` prefix is required for Vite to expose the variable to the client.

## 3. Authorized Origins

Ensure these origins are in your OAuth client config:

| Environment | Origin |
|-------------|--------|
| Local dev (Vite default) | `http://localhost:5173` |
| Local dev (port 3000) | `http://localhost:3000` |
| Local dev (port 3001) | `http://localhost:3001` |
| Production | `https://your-domain.com` |

Add each domain where your app will run.

## 4. Restart the Dev Server

After adding `.env`, restart the Vite dev server:

```bash
npm run dev
```

## 5. Verify

1. Navigate to `/login`
2. You should see the "Sign in with Google" button
3. Click it and complete the OAuth flow
4. You should be redirected to `/dashboard` with your profile visible in the navbar
