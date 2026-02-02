# Postkit

**AI-Powered LinkedIn Content Studio**

Transform your raw ideas into engaging, high-performing LinkedIn posts with AI. Postkit combines OpenRouter's Claude 3.5 Sonnet for text generation with intelligent visual creation to help you build your professional brand.

## Features

- **🎯 Personalized Content**: AI learns your role, company, audience, and goals
- **✨ Smart Generation**: Convert rough ideas into polished LinkedIn posts
- **🎨 Visual Creation**: Auto-generate quote cards, carousels, and abstract images
- **📊 Feedback Loop**: Track what you post to improve future suggestions
- **⚡ Beautiful UI**: Apple-inspired design with Framer Motion animations

## Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Icons**: Lucide React
- **Components**: Shadcn/UI
- **Auth**: NextAuth.js (Google Provider)
- **Database**: Prisma ORM + PostgreSQL
- **AI Text**: OpenRouter API (Claude 3.5 Sonnet)
- **AI Visuals**: Cloudflare Workers AI + html-to-image

## Setup Instructions

### 1. Prerequisites

- Node.js 18+ installed
- PostgreSQL database (local or Supabase)
- Google OAuth credentials
- OpenRouter API key
- Cloudflare account (for AI image generation)

### 2. Environment Variables

Copy `env.local.example` to `.env.local` and fill in your credentials:

```bash
cp env.local.example .env.local
```

Required variables:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/postkit"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with: openssl rand -base64 32"

# Google OAuth (get from Google Cloud Console)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# OpenRouter API (get from openrouter.ai)
OPENROUTER_API_KEY="your-openrouter-api-key"

# Cloudflare Workers AI (get from Cloudflare dashboard)
CLOUDFLARE_ACCOUNT_ID="your-cloudflare-account-id"
CLOUDFLARE_API_TOKEN="your-cloudflare-api-token"
```

### 3. Database Setup

Run Prisma migrations to create your database schema:

```bash
npx prisma generate
npx prisma db push
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Getting API Keys

### Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Go to Credentials → Create OAuth 2.0 Client ID
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret

### OpenRouter

1. Visit [openrouter.ai](https://openrouter.ai/)
2. Sign up and go to API Keys
3. Create a new API key
4. Add credits to your account

### Cloudflare Workers AI

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Navigate to Workers & Pages → AI
3. Get your Account ID from the dashboard
4. Create an API token with Workers AI permissions

## Project Structure

```
postkit/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/     # NextAuth endpoints
│   │   ├── posts/                  # Post generation & feedback
│   │   └── user/                   # User onboarding
│   ├── auth/signin/                # Sign-in page
│   ├── onboarding/                 # Onboarding wizard
│   ├── studio/                     # Main content studio
│   └── layout.tsx                  # Root layout
├── components/
│   ├── onboarding/                 # Onboarding wizard components
│   ├── studio/                     # Studio UI components
│   ├── visuals/                    # Visual generation components
│   ├── ui/                         # Shadcn/UI components
│   └── providers/                  # Context providers
├── lib/
│   ├── auth.ts                     # NextAuth configuration
│   ├── prisma.ts                   # Prisma client
│   ├── llm-service.ts              # OpenRouter integration
│   └── visual-service.ts           # Visual generation logic
├── prisma/
│   └── schema.prisma               # Database schema
└── types/
    └── next-auth.d.ts              # NextAuth type extensions
```

## Usage Flow

1. **Sign In**: Authenticate with Google
2. **Onboarding**: Complete 5-step profile setup (role, company, audience, goal, frequency)
3. **Studio**: Enter raw ideas and generate posts
4. **Customize**: Choose post length (Short/Medium/Long) and style preferences
5. **Generate**: AI creates text + visual in seconds
6. **Export**: Copy text and download image
7. **Feedback**: Mark if you posted it to improve future suggestions

## Architecture Highlights

### Context-Aware Generation

The LLM service injects user profile data into the system prompt:

```typescript
// User's onboarding data shapes every post
const systemPrompt = `You are writing for LinkedIn.
The user is a ${role} at ${company} targeting ${audience} to achieve ${goal}.`
```

### Smart Visual Strategy

- **Text-based visuals** (quotes, carousels): React components → html-to-image
- **Abstract images**: Cloudflare Workers AI (Stable Diffusion)
- **Why?** AI models handle typography poorly, so we render text ourselves

### Decoupled Generation

The `generatePost()` function is API-route based, making it easy to trigger from:
- Web UI (current)
- WhatsApp webhook (future)
- Slack bot (future)

## Development

### Database Changes

After modifying `prisma/schema.prisma`:

```bash
npx prisma generate
npx prisma db push
```

### Type Safety

The project uses TypeScript throughout. Run type checking:

```bash
npm run build
```

## Future Enhancements

- [ ] WhatsApp integration for on-the-go generation
- [ ] Post scheduling and calendar
- [ ] Analytics dashboard (engagement predictions)
- [ ] Multi-platform support (Twitter, Instagram)
- [ ] A/B testing for post variations
- [ ] Fine-tuned model based on user feedback

## License

MIT
