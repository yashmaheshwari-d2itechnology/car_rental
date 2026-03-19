This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Environment variables

The application relies on a few environment variables for things like JWT signing and email delivery. Create a `.env.local` file in the project root with values such as:

```env
JWT_SECRET=some_long_random_string          # used to sign access tokens
GMAIL_USER=your@gmail.com         # Gmail address used to send messages
GMAIL_APP_PASS=app-password        # 16-character App Password from Gmail
MASTER_OTP = 6-digit master otp    #master otp for testing
EMAIL_SEND = true/false            #false if testing, then master otp is enabled, if false then master otp is disabled
```

The authentication flow uses JWTs for access tokens and random strings for refresh tokens; refresh tokens are persisted in MongoDB along with the user ID and role (via the `Session` collection). Cookies named `token` and `refresh_token` are set on the client.

Adjust other variables as needed.

### Authentication endpoints

- `POST /api/auth/generateOtp` – request OTP, returns success and sends code via SMS/email.
- `POST /api/auth/verifyOtp` – supply `{ phone, otp, role }`; returns `token` cookie and `refresh_token` cookie. A session record is created in MongoDB with the refresh token, user id, and role.
- `POST /api/auth/refresh` – rotates tokens using stored refresh token cookie and issues new access and refresh tokens.
- `POST /api/auth/logout` – marks the session expired and clears both cookies.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
