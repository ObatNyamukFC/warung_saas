# Contributing to Business Intelligence Platform

Thank you for your interest in contributing to the Business Intelligence Platform! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing Requirements](#testing-requirements)
- [Documentation](#documentation)
- [Project Structure](#project-structure)
- [Common Tasks](#common-tasks)

## Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inclusive environment for all contributors. We expect all participants to:

- Be respectful and considerate
- Accept constructive criticism gracefully
- Focus on what is best for the community
- Show empathy towards other community members

### Unacceptable Behavior

- Harassment, discrimination, or offensive comments
- Trolling, insulting/derogatory comments, and personal attacks
- Public or private harassment
- Publishing others' private information without permission

## Getting Started

### Prerequisites

Before you begin, ensure you have:

- **Node.js** 18.x or higher
- **pnpm** 8.x or higher
- **Git** for version control
- A code editor (VS Code recommended)

### Initial Setup

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/business-intelligence-platform.git
   cd business-intelligence-platform
   ```

3. **Add upstream remote**
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/business-intelligence-platform.git
   ```

4. **Install dependencies**
   ```bash
   pnpm install
   ```

5. **Set up environment variables**
   ```bash
   cd apps/web
   cp .env.example .env
   # Edit .env with your configuration
   ```

6. **Run the development server**
   ```bash
   pnpm dev
   ```

## Development Workflow

### 1. Create a Feature Branch

Always create a new branch for your work:

```bash
# Update your main branch
git checkout main
git pull upstream main

# Create a feature branch
git checkout -b feature/your-feature-name
# or
git checkout -b fix/bug-description
```

### Branch Naming Convention

- `feature/` - New features (e.g., `feature/add-export-functionality`)
- `fix/` - Bug fixes (e.g., `fix/login-validation-error`)
- `docs/` - Documentation updates (e.g., `docs/update-api-guide`)
- `refactor/` - Code refactoring (e.g., `refactor/optimize-sync-engine`)
- `test/` - Adding or updating tests (e.g., `test/add-unit-tests`)
- `chore/` - Maintenance tasks (e.g., `chore/update-dependencies`)

### 2. Make Your Changes

- Write clean, readable code
- Follow the coding standards (see below)
- Add tests for new functionality
- Update documentation as needed

### 3. Test Your Changes

```bash
# Run unit tests
pnpm test

# Run E2E tests
pnpm test:e2e

# Run type checking
pnpm type-check

# Run linting
pnpm lint
```

### 4. Commit Your Changes

Follow the commit message guidelines (see below):

```bash
git add .
git commit -m "feat: add export functionality to reports"
```

### 5. Push and Create Pull Request

```bash
git push origin feature/your-feature-name
```

Then create a Pull Request on GitHub.

## Coding Standards

### TypeScript

- **Use TypeScript** for all new code
- **Enable strict mode** - all code must pass strict type checking
- **Avoid `any` type** - use proper types or `unknown`
- **Use interfaces** for object shapes
- **Use type aliases** for unions and complex types

```typescript
// ✅ Good
interface User {
  id: string;
  email: string;
  name: string;
}

function getUser(id: string): Promise<User> {
  // implementation
}

// ❌ Bad
function getUser(id: any): any {
  // implementation
}
```

### React Components

- **Use functional components** with hooks
- **Use TypeScript** for props typing
- **Extract complex logic** into custom hooks
- **Keep components small** and focused

```typescript
// ✅ Good
interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
}

export function Button({ label, onClick, variant = 'primary' }: ButtonProps) {
  return (
    <button onClick={onClick} className={`btn-${variant}`}>
      {label}
    </button>
  );
}

// ❌ Bad
export function Button(props: any) {
  return <button onClick={props.onClick}>{props.label}</button>;
}
```

### File Organization

- **One component per file**
- **Co-locate related files** (component, styles, tests)
- **Use index files** for clean imports
- **Group by feature**, not by type

```
src/
  components/
    dashboard/
      stat-card.tsx
      stat-card.test.tsx
      revenue-chart.tsx
      revenue-chart.test.tsx
      index.ts
```

### Naming Conventions

- **Components**: PascalCase (`UserProfile.tsx`)
- **Hooks**: camelCase with `use` prefix (`useAuth.ts`)
- **Utilities**: camelCase (`formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces**: PascalCase (`UserData`, `ApiResponse`)

### Code Style

- **Use 2 spaces** for indentation
- **Use single quotes** for strings
- **Add trailing commas** in multi-line objects/arrays
- **Use semicolons**
- **Max line length**: 100 characters

```typescript
// ✅ Good
const user = {
  id: '123',
  name: 'John Doe',
  email: 'john@example.com',
};

// ❌ Bad
const user = {
  id: "123",
  name: "John Doe",
  email: "john@example.com"
}
```

## Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, missing semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `ci`: CI/CD changes

### Examples

```bash
# Feature
feat(dashboard): add export to PDF functionality

# Bug fix
fix(auth): resolve token refresh issue on logout

# Documentation
docs(api): update authentication endpoints documentation

# Refactoring
refactor(sync): optimize conflict resolution algorithm

# Performance
perf(maps): improve marker rendering performance

# Test
test(reports): add unit tests for report generator
```

### Scope

The scope should be the name of the package or feature affected:

- `auth` - Authentication
- `dashboard` - Dashboard features
- `sync` - Sync engine
- `maps` - Map functionality
- `reports` - Reporting features
- `api` - API changes
- `db` - Database changes

## Pull Request Process

### Before Submitting

1. **Update your branch** with the latest main
   ```bash
   git checkout main
   git pull upstream main
   git checkout your-feature-branch
   git rebase main
   ```

2. **Run all tests**
   ```bash
   pnpm test
   pnpm test:e2e
   pnpm type-check
   pnpm lint
   ```

3. **Update documentation** if needed

4. **Add changeset** for version tracking
   ```bash
   pnpm changeset
   ```

### PR Title Format

Use the same format as commit messages:

```
feat(dashboard): add export to PDF functionality
```

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests added/updated
- [ ] E2E tests added/updated
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No new warnings generated
- [ ] Tests pass locally
```

### Review Process

1. **Automated checks** must pass (CI/CD)
2. **At least one approval** required from maintainers
3. **All comments addressed** before merging
4. **Squash and merge** preferred for clean history

## Testing Requirements

### Unit Tests

- **Required** for all new functions and utilities
- **Use Jest** for testing framework
- **Aim for 80%+ coverage** on new code

```typescript
// Example unit test
import { formatCurrency } from './utils';

describe('formatCurrency', () => {
  it('should format number as currency', () => {
    expect(formatCurrency(1000)).toBe('$1,000.00');
  });

  it('should handle zero', () => {
    expect(formatCurrency(0)).toBe('$0.00');
  });
});
```

### Integration Tests

- **Required** for API endpoints
- **Test happy paths** and error cases
- **Mock external dependencies**

### E2E Tests

- **Required** for critical user flows
- **Use Playwright** for E2E testing
- **Test on multiple browsers** if possible

```typescript
// Example E2E test
import { test, expect } from '@playwright/test';

test('user can login', async ({ page }) => {
  await page.goto('/login');
  await page.fill('[name="email"]', 'demo@business.com');
  await page.fill('[name="password"]', 'demo123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL('/dashboard');
});
```

## Documentation

### Code Documentation

- **Add JSDoc comments** for public APIs
- **Explain complex logic** with inline comments
- **Document assumptions** and edge cases

```typescript
/**
 * Calculates the market viability score for a business opportunity
 * 
 * @param demographics - Local demographic data
 * @param competition - Competitor analysis results
 * @param footTraffic - Foot traffic patterns
 * @returns Viability score between 0-100
 * 
 * @example
 * const score = calculateViabilityScore(demographics, competition, footTraffic);
 * console.log(score); // 85
 */
export function calculateViabilityScore(
  demographics: Demographics,
  competition: CompetitionData,
  footTraffic: FootTrafficData
): number {
  // Implementation
}
```

### README Updates

Update relevant README files when:
- Adding new features
- Changing configuration
- Updating dependencies
- Modifying setup process

### API Documentation

Document API changes in:
- OpenAPI/Swagger specs
- API documentation files
- Inline code comments

## Project Structure

```
business-intelligence-platform/
├── apps/
│   └── web/                    # Next.js web application
│       ├── src/
│       │   ├── app/           # App router pages
│       │   ├── components/    # React components
│       │   ├── hooks/         # Custom hooks
│       │   ├── lib/           # Utilities and helpers
│       │   └── store/         # State management
│       └── public/            # Static assets
├── packages/
│   ├── db/                    # Database layer
│   ├── sync/                  # Sync engine
│   ├── modules/               # Business logic modules
│   └── shared/                # Shared utilities
├── system-design/             # System design documentation
└── docs/                      # Additional documentation
```

### Package Guidelines

Each package should:
- Have its own `package.json`
- Export a clear public API via `index.ts`
- Include tests in `__tests__` or `.test.ts` files
- Have a README explaining its purpose

## Common Tasks

### Adding a New Component

1. Create component file in appropriate directory
2. Add TypeScript types for props
3. Implement component logic
4. Add unit tests
5. Export from index file
6. Update Storybook (if applicable)

### Adding a New API Endpoint

1. Create route handler in `apps/web/src/app/api/`
2. Add request/response types
3. Implement business logic
4. Add validation
5. Add error handling
6. Write integration tests
7. Update API documentation

### Adding a New Package

1. Create package directory in `packages/`
2. Add `package.json` with proper configuration
3. Add `tsconfig.json` extending root config
4. Implement package functionality
5. Add tests
6. Add README
7. Update root `pnpm-workspace.yaml` if needed

### Updating Dependencies

```bash
# Update specific package
pnpm update package-name

# Update all packages
pnpm update --recursive

# Check for outdated packages
pnpm outdated
```

### Running Specific Tests

```bash
# Run tests for specific file
pnpm test src/lib/utils.test.ts

# Run tests in watch mode
pnpm test --watch

# Run tests with coverage
pnpm test --coverage

# Run specific E2E test
pnpm test:e2e tests/auth.spec.ts
```

### Debugging

```bash
# Debug Next.js app
NODE_OPTIONS='--inspect' pnpm dev

# Debug tests
node --inspect-brk node_modules/.bin/jest --runInBand
```

## Getting Help

### Resources

- **Documentation**: Check `/docs` and `system-design/` folders
- **Issues**: Search existing issues on GitHub
- **Discussions**: Use GitHub Discussions for questions

### Asking Questions

When asking for help:
1. Search existing issues/discussions first
2. Provide context and what you've tried
3. Include error messages and logs
4. Share relevant code snippets
5. Specify your environment (OS, Node version, etc.)

### Reporting Bugs

Use the bug report template and include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details
- Error logs

### Suggesting Features

Use the feature request template and include:
- Clear description of the feature
- Use case and benefits
- Proposed implementation (if any)
- Alternative solutions considered

## Recognition

Contributors will be:
- Listed in the project README
- Mentioned in release notes
- Credited in the CHANGELOG

Thank you for contributing to the Business Intelligence Platform! 🎉

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).