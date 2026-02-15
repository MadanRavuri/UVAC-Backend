# UVAC Deployment Guide

## Frontend (Vercel)

### Setup
1. Create a new project on Vercel
2. Connect your GitHub repository
3. Set the root directory to `client`
4. Configure build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Node Version**: >= 16

### Environment Variables (in Vercel Dashboard)
- `VITE_API_URL` = `https://your-backend-name.onrender.com`

### Notes
- Frontend is configured as a static site
- Uses `vercel.json` for deployment configuration
- All API calls will be proxied to your Render backend

---

## Backend (Render)

### Setup
1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the root directory to `api`
4. Configure build settings:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Runtime**: Node 18+

### Environment Variables (in Render Dashboard)
Required variables from `api/.env.example`:
- `NODE_ENV` = `production`
- `PORT` = `10000`
- `MONGO_URI` = Your MongoDB connection string
- `DATABASE_URL` = Your PostgreSQL connection string
- `ADMIN_DATABASE_URL` = Your PostgreSQL admin connection string
- `JWT_SECRET` = Your secure JWT secret
- `EMAIL_USER` = Your email address
- `EMAIL_PASSWORD` = Your email app password
- `EMAIL_FROM` = Your email address
- `ALLOWED_ORIGINS` = `https://your-vercel-frontend-url.vercel.app`

### Notes
- Uses `render.yaml` for deployment configuration
- Server runs on port 10000 (Render's default)
- Health check available at `/api/test`

---

## Deployment Steps

### 1. Deploy Backend First
1. Push your code to GitHub
2. Deploy to Render using the settings above
3. Wait for deployment to complete
4. Note your backend URL (e.g., `https://uvac-backend.onrender.com`)

### 2. Deploy Frontend
1. Update `VITE_API_URL` in Vercel to your backend URL
2. Deploy to Vercel
3. Wait for deployment to complete

### 3. Test
1. Visit your Vercel frontend URL
2. Test user registration/login
3. Test booking functionality
4. Verify all API calls work

---

## Troubleshooting

### Common Issues
- **CORS Errors**: Ensure your frontend URL is in `ALLOWED_ORIGINS` on Render
- **Database Connection**: Verify connection strings are correct and accessible
- **Build Failures**: Check that all dependencies are installed correctly
- **Environment Variables**: Ensure all required variables are set in both platforms

### Health Checks
- Backend health: `https://your-backend.onrender.com/api/test`
- Frontend build: Check Vercel build logs for any errors

---

## Security Notes
- Never commit `.env` files to your repository
- Use strong, unique secrets for `JWT_SECRET`
- Use app passwords for email authentication
- Regularly rotate your secrets
- Monitor your deployments for unusual activity
