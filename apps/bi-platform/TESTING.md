# Testing Guide

Comprehensive testing documentation for the Business Intelligence Platform.

## Table of Contents

1. [Testing Strategy](#testing-strategy)
2. [Unit Testing](#unit-testing)
3. [Integration Testing](#integration-testing)
4. [E2E Testing](#e2e-testing)
5. [Performance Testing](#performance-testing)
6. [Running Tests](#running-tests)

## Testing Strategy

### Test Pyramid

```
        /\
       /E2E\
      /------\
     /  INT   \
    /----------\
   /    UNIT    \
  /--------------\
```

- **Unit Tests (70%)**: Test individual functions and components
- **Integration Tests (20%)**: Test component interactions
- **E2E Tests (10%)**: Test complete user flows

### Coverage Goals

- **Overall**: 70%+ code coverage
- **Critical paths**: 90%+ coverage
- **Business logic**: 85%+ coverage
- **UI components**: 60%+ coverage

## Unit Testing

### Setup

We use **Jest** with **React Testing Library** for unit tests.

**Configuration**: `apps/web/jest.config.js`

### Writing Unit Tests

#### Testing Components

```typescript
// apps/web/src/components/ui/__tests__/button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../button';

describe('Button Component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('applies variant styles', () => {
    const { container } = render(<Button variant="destructive">Delete</Button>);
    const button = container.querySelector('button');
    expect(button).toHaveClass('bg-destructive');
  });
});
```

#### Testing Hooks

```typescript
// apps/web/src/hooks/__tests__/useAuth.test.ts
import { renderHook, act } from '@testing-library/react';
import { useAuth } from '../useAuth';

describe('useAuth Hook', () => {
  it('should initialize with null user', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.user).toBeNull();
  });

  it('should login user', async () => {
    const { result } = renderHook(() => useAuth());
    
    await act(async () => {
      await result.current.login('test@example.com', 'password');
    });
    
    expect(result.current.user).toBeDefined();
    expect(result.current.isAuthenticated).toBe(true);
  });
});
```

#### Testing API Client

```typescript
// apps/web/src/lib/__tests__/api.test.ts
import { apiClient } from '../api';

describe('API Client', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
  });

  it('should make GET request', async () => {
    const mockData = { id: 1, name: 'Test' };
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockData,
    });

    const result = await apiClient.get('/test');
    expect(result).toEqual(mockData);
  });

  it('should handle errors', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      status: 404,
    });

    await expect(apiClient.get('/test')).rejects.toThrow();
  });
});
```

#### Testing Utilities

```typescript
// apps/web/src/lib/__tests__/utils.test.ts
import { cn, formatCurrency, formatDate } from '../utils';

describe('Utility Functions', () => {
  describe('cn', () => {
    it('should merge class names', () => {
      expect(cn('class1', 'class2')).toBe('class1 class2');
    });
  });

  describe('formatCurrency', () => {
    it('should format IDR currency', () => {
      expect(formatCurrency(1000000, 'IDR')).toBe('Rp 1,000,000');
    });
  });

  describe('formatDate', () => {
    it('should format date', () => {
      const date = new Date('2024-01-15');
      expect(formatDate(date)).toBe('15/01/2024');
    });
  });
});
```

### Best Practices

1. **Arrange-Act-Assert Pattern**
   ```typescript
   it('should do something', () => {
     // Arrange
     const input = 'test';
     
     // Act
     const result = doSomething(input);
     
     // Assert
     expect(result).toBe('expected');
   });
   ```

2. **Test One Thing Per Test**
   ```typescript
   // Good
   it('should validate email format', () => {
     expect(isValidEmail('test@example.com')).toBe(true);
   });
   
   it('should reject invalid email', () => {
     expect(isValidEmail('invalid')).toBe(false);
   });
   
   // Bad
   it('should validate email', () => {
     expect(isValidEmail('test@example.com')).toBe(true);
     expect(isValidEmail('invalid')).toBe(false);
     expect(isValidEmail('')).toBe(false);
   });
   ```

3. **Use Descriptive Test Names**
   ```typescript
   // Good
   it('should return error when email is empty', () => {});
   
   // Bad
   it('test email', () => {});
   ```

4. **Mock External Dependencies**
   ```typescript
   jest.mock('../api', () => ({
     apiClient: {
       get: jest.fn(),
       post: jest.fn(),
     },
   }));
   ```

## Integration Testing

### Testing Component Integration

```typescript
// apps/web/src/app/(dashboard)/__tests__/dashboard.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import DashboardPage from '../dashboard/page';

describe('Dashboard Integration', () => {
  it('should load and display dashboard data', async () => {
    render(<DashboardPage />);
    
    await waitFor(() => {
      expect(screen.getByText('Total Analyses')).toBeInTheDocument();
      expect(screen.getByText('Active Opportunities')).toBeInTheDocument();
    });
  });

  it('should navigate to analysis page', async () => {
    render(<DashboardPage />);
    
    const button = screen.getByText('New Analysis');
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(window.location.pathname).toBe('/analysis');
    });
  });
});
```

### Testing Store Integration

```typescript
// apps/web/src/store/__tests__/integration.test.ts
import { useAuthStore } from '../authStore';
import { useAnalysisStore } from '../analysisStore';

describe('Store Integration', () => {
  it('should sync auth state with analysis store', () => {
    const { login } = useAuthStore.getState();
    const { analyses } = useAnalysisStore.getState();
    
    login({ id: '1', email: 'test@example.com' });
    
    expect(analyses).toHaveLength(0);
    // Analyses should be filtered by user
  });
});
```

## E2E Testing

### Setup

We use **Playwright** for end-to-end testing.

**Configuration**: `apps/web/playwright.config.ts`

### Writing E2E Tests

#### Authentication Flow

```typescript
// apps/web/e2e/auth.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Authentication', () => {
  test('should login successfully', async ({ page }) => {
    await page.goto('/login');
    
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    
    await expect(page).toHaveURL('/dashboard');
    await expect(page.locator('text=Welcome back')).toBeVisible();
  });

  test('should show validation errors', async ({ page }) => {
    await page.goto('/login');
    await page.click('button[type="submit"]');
    
    await expect(page.locator('text=Email is required')).toBeVisible();
    await expect(page.locator('text=Password is required')).toBeVisible();
  });
});
```

#### Dashboard Flow

```typescript
// apps/web/e2e/dashboard.spec.ts
test.describe('Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Login before each test
    await page.goto('/login');
    await page.fill('input[type="email"]', 'test@example.com');
    await page.fill('input[type="password"]', 'password123');
    await page.click('button[type="submit"]');
    await page.waitForURL('/dashboard');
  });

  test('should display analytics widgets', async ({ page }) => {
    await expect(page.locator('text=Total Analyses')).toBeVisible();
    await expect(page.locator('text=Active Opportunities')).toBeVisible();
  });

  test('should create new analysis', async ({ page }) => {
    await page.click('text=New Analysis');
    await expect(page).toHaveURL('/analysis');
    
    await page.fill('input[name="location"]', 'Jakarta');
    await page.click('button:has-text("Start Analysis")');
    
    await expect(page.locator('text=Analysis created')).toBeVisible();
  });
});
```

#### Market Analysis Flow

```typescript
// apps/web/e2e/analysis.spec.ts
test.describe('Market Analysis', () => {
  test('should complete analysis wizard', async ({ page }) => {
    await page.goto('/analysis');
    
    // Step 1: Location
    await page.fill('input[name="location"]', 'Jakarta, Indonesia');
    await page.click('button:has-text("Next")');
    
    // Step 2: Business Type
    await page.click('text=Restaurant');
    await page.click('button:has-text("Next")');
    
    // Step 3: Analysis Options
    await page.check('input[name="includeCompetitors"]');
    await page.check('input[name="includeDemographics"]');
    await page.click('button:has-text("Analyze")');
    
    // Wait for results
    await expect(page.locator('text=Analysis Complete')).toBeVisible({
      timeout: 30000,
    });
  });
});
```

### E2E Best Practices

1. **Use Page Object Model**
   ```typescript
   // e2e/pages/LoginPage.ts
   export class LoginPage {
     constructor(private page: Page) {}
     
     async goto() {
       await this.page.goto('/login');
     }
     
     async login(email: string, password: string) {
       await this.page.fill('input[type="email"]', email);
       await this.page.fill('input[type="password"]', password);
       await this.page.click('button[type="submit"]');
     }
   }
   ```

2. **Use Test Fixtures**
   ```typescript
   test.beforeEach(async ({ page }) => {
     // Setup test data
     await setupTestData();
   });
   
   test.afterEach(async ({ page }) => {
     // Cleanup
     await cleanupTestData();
   });
   ```

3. **Handle Async Operations**
   ```typescript
   await page.waitForSelector('text=Loaded');
   await page.waitForURL('/dashboard');
   await page.waitForLoadState('networkidle');
   ```

## Performance Testing

### Load Testing with k6

```javascript
// performance/load-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 }, // Ramp up
    { duration: '5m', target: 100 }, // Stay at 100 users
    { duration: '2m', target: 0 },   // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'], // 95% of requests under 500ms
    http_req_failed: ['rate<0.01'],   // Error rate under 1%
  },
};

export default function () {
  const res = http.get('http://localhost:3000/api/analyses');
  
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  
  sleep(1);
}
```

### Lighthouse Performance Testing

```bash
# Install Lighthouse
npm install -g lighthouse

# Run performance audit
lighthouse http://localhost:3000 --output html --output-path ./report.html

# Target scores:
# Performance: 90+
# Accessibility: 95+
# Best Practices: 95+
# SEO: 95+
```

## Running Tests

### Unit Tests

```bash
# Run all unit tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage

# Run specific test file
pnpm test src/lib/__tests__/api.test.ts
```

### E2E Tests

```bash
# Install Playwright browsers
pnpm exec playwright install

# Run E2E tests
pnpm test:e2e

# Run E2E tests in UI mode
pnpm exec playwright test --ui

# Run specific test
pnpm exec playwright test e2e/auth.spec.ts

# Debug tests
pnpm exec playwright test --debug
```

### Performance Tests

```bash
# Install k6
brew install k6  # macOS
# or download from https://k6.io/

# Run load test
k6 run performance/load-test.js

# Run with custom VUs
k6 run --vus 50 --duration 30s performance/load-test.js
```

## CI/CD Integration

Tests run automatically in GitHub Actions:

```yaml
# .github/workflows/ci.yml
- name: Run tests
  run: pnpm test

- name: Run E2E tests
  run: pnpm test:e2e

- name: Upload coverage
  uses: codecov/codecov-action@v3
```

## Test Coverage Reports

View coverage reports:

```bash
# Generate coverage report
pnpm test:coverage

# Open HTML report
open coverage/lcov-report/index.html
```

## Debugging Tests

### Jest Debugging

```bash
# Debug in VS Code
# Add breakpoint and run "Jest: Debug"

# Debug in Chrome DevTools
node --inspect-brk node_modules/.bin/jest --runInBand
```

### Playwright Debugging

```bash
# Debug mode
pnpm exec playwright test --debug

# Headed mode
pnpm exec playwright test --headed

# Slow motion
pnpm exec playwright test --slow-mo=1000
```

## Common Testing Patterns

### Mocking API Calls

```typescript
jest.mock('../api', () => ({
  apiClient: {
    get: jest.fn().mockResolvedValue({ data: [] }),
    post: jest.fn().mockResolvedValue({ success: true }),
  },
}));
```

### Testing Async Code

```typescript
it('should fetch data', async () => {
  const data = await fetchData();
  expect(data).toBeDefined();
});
```

### Testing Error Handling

```typescript
it('should handle errors', async () => {
  await expect(failingFunction()).rejects.toThrow('Error message');
});
```

## Resources

- [Jest Documentation](https://jestjs.io/)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev/)
- [k6 Documentation](https://k6.io/docs/)

---

**Last Updated:** 2024-01-15
**Version:** 1.0.0