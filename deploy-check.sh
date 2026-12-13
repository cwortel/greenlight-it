#!/usr/bin/env bash
# Quick deployment checklist
# Run this to validate your setup before first deployment

echo "🚀 Greenlight-IT Deployment Checklist"
echo "====================================="
echo ""

# Check 1: Git
echo "✓ Checking Git setup..."
if git rev-parse --git-dir > /dev/null 2>&1; then
  echo "  ✅ Git repository found"
  BRANCH=$(git rev-parse --abbrev-ref HEAD)
  echo "  📍 Current branch: $BRANCH"
  if [ "$BRANCH" != "main" ]; then
    echo "  ⚠️  You're on '$BRANCH' (deployment uses 'main' branch)"
  fi
else
  echo "  ❌ Not in a Git repository"
fi
echo ""

# Check 2: Node & npm
echo "✓ Checking Node.js environment..."
if command -v node &> /dev/null; then
  NODE_VERSION=$(node -v)
  echo "  ✅ Node.js: $NODE_VERSION"
else
  echo "  ❌ Node.js not found"
fi
if [ -f ".nvmrc" ]; then
  echo "  ✅ .nvmrc configured for version: $(cat .nvmrc)"
fi
echo ""

# Check 3: npm dependencies
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
  echo "  ✅ Dependencies installed"
else
  echo "  ⚠️  Run 'npm install' to install dependencies"
fi
echo ""

# Check 4: Build capability
echo "✓ Checking build setup..."
if grep -q '"build"' package.json; then
  echo "  ✅ Build script configured"
  if npm run build > /dev/null 2>&1; then
    echo "  ✅ Build succeeds"
    if [ -d "dist" ]; then
      SIZE=$(du -sh dist | cut -f1)
      PAGES=$(find dist -name "index.html" | wc -l)
      echo "  📦 Output size: $SIZE ($PAGES pages)"
    fi
  else
    echo "  ❌ Build failed - run 'npm run build' to debug"
  fi
else
  echo "  ❌ Build script not found in package.json"
fi
echo ""

# Check 5: GitHub Actions
echo "✓ Checking GitHub Actions workflows..."
if [ -f ".github/workflows/build.yml" ]; then
  echo "  ✅ CI/CD workflow configured"
else
  echo "  ⚠️  Build workflow not found"
fi
if [ -f ".github/workflows/deploy.yml" ]; then
  echo "  ✅ Deployment workflow configured"
  echo "  📝 Next: Set GitHub secrets in repository Settings"
  echo "     Secrets needed: SFTP_HOST, SFTP_PORT, SFTP_USERNAME, SFTP_PASSWORD, SFTP_REMOTE_DIR"
else
  echo "  ⚠️  Deployment workflow not found"
fi
echo ""

# Check 6: Documentation
echo "✓ Checking documentation..."
if [ -f "README.md" ]; then
  echo "  ✅ README.md found"
fi
if [ -f "DEPLOYMENT.md" ]; then
  echo "  ✅ DEPLOYMENT.md found (see this for detailed instructions)"
fi
echo ""

# Check 7: Essential files
echo "✓ Checking essential project files..."
FILES=("package.json" "astro.config.mjs" "tsconfig.json" "public/.htaccess" "src/content.ts" "src/layouts/Base.astro" "src/styles.css")
for file in "${FILES[@]}"; do
  if [ -f "$file" ]; then
    echo "  ✅ $file"
  else
    echo "  ❌ $file (missing)"
  fi
done
echo ""

echo "====================================="
echo "📋 DEPLOYMENT READINESS SUMMARY"
echo "====================================="
echo ""
echo "To deploy to your hosting provider:"
echo ""
echo "1️⃣  Configure GitHub Secrets:"
echo "   Go to: GitHub repo → Settings → Secrets and variables → Actions"
echo "   Add: SFTP_HOST, SFTP_PORT, SFTP_USERNAME, SFTP_PASSWORD, SFTP_REMOTE_DIR"
echo ""
echo "2️⃣  Push to main branch:"
echo "   git push origin main"
echo ""
echo "3️⃣  Watch deployment:"
echo "   Go to: GitHub repo → Actions → Build & Deploy workflow"
echo ""
echo "4️⃣  Verify on your domain:"
echo "   Open: https://greenlight-it.nl/"
echo ""
echo "📖 For detailed instructions, see: DEPLOYMENT.md"
echo ""
