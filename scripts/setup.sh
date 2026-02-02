#!/bin/bash

echo "🚀 Postkit Setup Script"
echo "======================="
echo ""

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local from template..."
    cp env.local.example .env.local
    echo "✅ Created .env.local - Please fill in your API keys!"
    echo ""
    echo "Required credentials:"
    echo "  - DATABASE_URL (PostgreSQL connection string)"
    echo "  - NEXTAUTH_SECRET (run: openssl rand -base64 32)"
    echo "  - GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET"
    echo "  - OPENROUTER_API_KEY"
    echo "  - CLOUDFLARE_ACCOUNT_ID & CLOUDFLARE_API_TOKEN"
    echo ""
    read -p "Press Enter once you've filled in .env.local..."
else
    echo "✅ .env.local already exists"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🗄️  Setting up database..."
npx prisma generate
npx prisma db push

echo ""
echo "✨ Setup complete!"
echo ""
echo "To start the development server, run:"
echo "  npm run dev"
echo ""
echo "Then open http://localhost:3000 in your browser."
