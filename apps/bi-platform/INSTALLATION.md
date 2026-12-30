# Installation Guide for Developers

This guide covers the complete installation and setup process for developers who want to run, modify, or contribute to the Business Intelligence Platform.

## 📋 Prerequisites

### Required Software

1. **Node.js** (v20.x or higher)
   ```bash
   # Check version
   node --version
   
   # Install via nvm (recommended)
   nvm install 20
   nvm use 20
   ```

2. **npm** (v10.x or higher)
   ```bash
   # Check version
   npm --version
   
   # Update npm
   npm install -g npm@latest
   ```

3. **Git**
   ```bash
   # Check version
   git --version
   
   # Install from https://git-scm.com/downloads
   ```

### Optional but Recommended

- **VS Code** with extensions:
  - ESLint
  - Prettier
  - TypeScript and JavaScript Language Features
  - SQLite Viewer
  
- **Docker** (for containerized deployment)
- **PostgreSQL** (for production database)

## 🚀 Quick Installation

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/business-intelligence-platform.git
cd business-intelligence-platform
```

### 2. Install Dependencies

```bash
# Install all dependencies for all packages
npm install
```

This will install dependencies for:
- Root workspace
- All packages in `packages/`
- All apps in `apps/`

### 3. Build All Packages

```bash
# Build all packages in correct order
npm run build
```

This uses Turbo to build packages in the correct dependency order.

### 4. Start Development Servers

```bash
# Start all development servers
npm run dev
```

This will start:
- Web app (usually on http://localhost:3000)
- API server (usually on http://localhost:3001)
- Other services as configured

## 📦 Package-by-Package Installation

### Install Specific Package

```bash
# Install dependencies for a specific package
npm install --workspace=@bip/shared

# Build specific package
npm run build --workspace=@bip/shared
```

### Package Installation Order

For manual installation, follow this order:

1. **@bip/shared** (no dependencies)
   ```bash
   cd packages/shared
   npm install
   npm run build
   ```

2. **@bip/db** (depends on @bip/shared)
   ```bash
   cd packages/db
   npm install
   npm run build
   ```

3. **@bip/sync** (depends on @bip/shared, @bip/db)
   ```bash
   cd packages/sync
   npm install
   npm run build
   ```

4. **@bip/modules** (depends on @bip/shared, @bip/db)
   ```bash
   cd packages/modules
   npm install
   npm run build
   ```

## 🔧 Configuration

### Environment Variables

Create `.env` file in the root directory:

```env
# API Configuration
API_URL=http://localhost:3001
API_KEY=dev-api-key-change-in-production

# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/bip_dev
SQLITE_PATH=./data/local.db

# Sync Configuration
SYNC_INTERVAL=300000
SYNC_BATCH_SIZE=50
SYNC_RETRY_ATTEMPTS=3

# Feature Flags
ENABLE_OFFLINE_MODE=true
ENABLE_AUTO_SYNC=true
ENABLE_ANALYTICS=false

# Development
NODE_ENV=development
LOG_LEVEL=debug
```

### Package-Specific Configuration

#### @bip/db Configuration

Create `packages/db/.env`:
```env
DATABASE_PATH=./data/dev.db
DATABASE_BACKUP_PATH=./data/backups
```

#### @bip/sync Configuration

Create `packages/sync/.env`:
```env
SYNC_API_URL=http://localhost:3001/api/sync
SYNC_INTERVAL=300000
```

## 🗄️ Database Setup

### SQLite (Local Development)

SQLite databases are created automatically on first run.

```bash
# Initialize database
npm run db:init

# Run migrations
npm run db:migrate

# Seed development data
npm run db:seed
```

### PostgreSQL (Production)

1. **Install PostgreSQL**
   ```bash
   # Ubuntu/Debian
   sudo apt-get install postgresql postgresql-contrib
   
   # macOS
   brew install postgresql
   ```

2. **Create Database**
   ```bash
   # Connect to PostgreSQL
   psql -U postgres
   
   # Create database
   CREATE DATABASE bip_production;
   CREATE USER bip_user WITH PASSWORD 'secure_password';
   GRANT ALL PRIVILEGES ON DATABASE bip_production TO bip_user;
   ```

3. **Run Migrations**
   ```bash
   DATABASE_URL=postgresql://bip_user:secure_password@localhost:5432/bip_production npm run db:migrate
   ```

## 🧪 Testing Setup

### Install Test Dependencies

Test dependencies are included in the main installation.

### Run Tests

```bash
# Run all tests
npm run test

# Run tests for specific package
npm run test --workspace=@bip/sync

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Configuration

Each package has its own `vitest.config.ts`:

```typescript
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
    },
  },
});
```

## 🐳 Docker Setup

### Build Docker Image

```bash
# Build image
docker build -t bip:dev .

# Build with specific target
docker build --target development -t bip:dev .
```

### Run with Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Docker Compose Configuration

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  api:
    build:
      context: .
      target: development
    ports:
      - "3001:3001"
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:postgres@db:5432/bip_dev
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - db

  web:
    build:
      context: .
      target: development
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=development
      - API_URL=http://api:3001
    volumes:
      - .:/app
      - /app/node_modules
    depends_on:
      - api

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
      - POSTGRES_DB=bip_dev
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

## 🔍 Troubleshooting

### Common Issues

#### 1. TypeScript Errors

**Problem**: TypeScript can't find modules
```
Cannot find module '@bip/shared'
```

**Solution**:
```bash
# Rebuild all packages
npm run build

# Clear TypeScript cache
rm -rf packages/*/dist
rm -rf packages/*/.turbo

# Reinstall dependencies
rm -rf node_modules packages/*/node_modules
npm install
```

#### 2. SQLite Errors

**Problem**: Database locked or permission errors

**Solution**:
```bash
# Close all connections
pkill -f "node.*sqlite"

# Remove lock file
rm -f data/*.db-shm data/*.db-wal

# Recreate database
npm run db:reset
```

#### 3. Port Already in Use

**Problem**: Port 3000 or 3001 already in use

**Solution**:
```bash
# Find process using port
lsof -i :3000
lsof -i :3001

# Kill process
kill -9 <PID>

# Or use different ports
PORT=3002 npm run dev
```

#### 4. Build Failures

**Problem**: Build fails with errors

**Solution**:
```bash
# Clean build artifacts
npm run clean

# Clear Turbo cache
rm -rf .turbo

# Rebuild
npm run build
```

#### 5. Dependency Issues

**Problem**: Dependency conflicts or missing packages

**Solution**:
```bash
# Clear all node_modules
rm -rf node_modules packages/*/node_modules

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

## 🛠️ Development Tools

### Recommended VS Code Extensions

Install these extensions for the best development experience:

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "prisma.prisma",
    "ms-vscode.vscode-typescript-next",
    "alexcvzz.vscode-sqlite"
  ]
}
```

### VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true
}
```

## 📚 Additional Resources

### Documentation
- [System Design](./system-design/README.md)
- [API Documentation](./docs/api.md)
- [Contributing Guide](./CONTRIBUTING.md)
- [Code of Conduct](./CODE_OF_CONDUCT.md)

### Scripts Reference

```bash
# Development
npm run dev              # Start all dev servers
npm run dev:web          # Start web app only
npm run dev:api          # Start API server only

# Building
npm run build            # Build all packages
npm run build:watch      # Build in watch mode

# Testing
npm run test             # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with coverage

# Linting
npm run lint             # Lint all packages
npm run lint:fix         # Fix linting issues

# Database
npm run db:init          # Initialize database
npm run db:migrate       # Run migrations
npm run db:seed          # Seed data
npm run db:reset         # Reset database

# Cleaning
npm run clean            # Clean build artifacts
npm run clean:all        # Clean everything including node_modules
```

## 🚀 Next Steps

After successful installation:

1. **Explore the codebase**
   - Read the [Architecture Overview](./system-design/01-architecture-overview.md)
   - Review package READMEs
   - Check example implementations

2. **Run the test suite**
   ```bash
   npm run test
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

4. **Make your first change**
   - Pick an issue from GitHub
   - Create a feature branch
   - Make changes and test
   - Submit a pull request

## 💬 Getting Help

- **Documentation**: Check the `docs/` directory
- **Issues**: [GitHub Issues](https://github.com/yourusername/bip/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/bip/discussions)
- **Discord**: [Join our community](https://discord.gg/yourinvite)

---

**Happy coding! 🎉**