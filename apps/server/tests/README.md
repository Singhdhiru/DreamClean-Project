# API Test Suite

Clean, modular, and developer-friendly test structure.

## 📁 Test Structure

```
tests/
├── helpers/
│   ├── testData.ts          # Test data generators
│   ├── testSetup.ts         # Database setup utilities
│   └── assertions.ts        # Custom assertion helpers
├── admin.test.ts            # Admin API tests
├── maids.test.ts            # Maids API tests
├── bookings.test.ts         # Bookings API tests
├── index.test.ts            # Main test runner
└── README.md                # This file
```

## 🚀 Quick Start

### Run All Tests
```bash
cd apps/server
bun test
```

### Run Specific Test File
```bash
bun test tests/admin.test.ts
bun test tests/maids.test.ts
bun test tests/bookings.test.ts
```

### Watch Mode
```bash
bun test --watch
```

### With Coverage
```bash
bun test --coverage
```

## 📊 Test Coverage

### Admin API (11 tests)
- ✅ Login with valid/invalid credentials
- ✅ Token verification
- ✅ Profile management
- ✅ Error handling

### Maids API (15 tests)
- ✅ List all maids
- ✅ Register new maid
- ✅ Update maid status
- ✅ Validation (email, phone, aadhar)
- ✅ Duplicate prevention
- ✅ Error handling

### Bookings API (18 tests)
- ✅ List all bookings
- ✅ Create new booking
- ✅ Get booking by ID
- ✅ Update booking status
- ✅ Delete booking
- ✅ Validation
- ✅ Duplicate prevention
- ✅ Error handling

**Total: 44 comprehensive test cases**

## 🛠️ Helper Utilities

### Test Data Generators (`helpers/testData.ts`)
```typescript
import { generateUniqueMaid, generateUniqueBooking } from "./helpers/testData";

// Generate unique test data
const maid = generateUniqueMaid();
const booking = generateUniqueBooking();
```

### Custom Assertions (`helpers/assertions.ts`)
```typescript
import { expectSuccess, expectError, expectMaidStructure } from "./helpers/assertions";

// Use custom assertions
expectSuccess(response, 200);
expectError(response, 400);
expectMaidStructure(maid);
```

### Test Setup (`helpers/testSetup.ts`)
```typescript
import { setupTestDatabase, createAuthHeader } from "./helpers/testSetup";

// Setup database connection
await setupTestDatabase();

// Create auth header
const headers = createAuthHeader(token);
```

## 📝 Writing New Tests

### 1. Create Test File
```typescript
// tests/newFeature.test.ts
import { beforeAll, describe, expect, it } from "bun:test";
import request from "supertest";
import { app } from "../index";
import { setupTestDatabase } from "./helpers/testSetup";

describe("New Feature API", () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  it("should do something", async () => {
    const response = await request(app).get("/api/new-feature");
    expect(response.status).toBe(200);
  });
});
```

### 2. Add to Main Test Runner
```typescript
// tests/index.test.ts
import "./newFeature.test";
```

### 3. Run Tests
```bash
bun test tests/newFeature.test.ts
```

## 🎯 Best Practices

### ✅ Do's
- Use helper functions for common operations
- Generate unique test data to avoid conflicts
- Use descriptive test names with "should"
- Test both success and error cases
- Keep tests independent and isolated
- Clean up test data after tests

### ❌ Don'ts
- Don't use hardcoded test data
- Don't depend on test execution order
- Don't test multiple things in one test
- Don't skip error case testing
- Don't leave console.logs in tests

## 🔍 Debugging Tests

### Run Single Test
```typescript
it.only("should test this one", async () => {
  // Test code
});
```

### Skip Test
```typescript
it.skip("should skip this", async () => {
  // Test code
});
```

### Add Debug Output
```typescript
console.log("Response:", response.body);
console.log("Status:", response.status);
```

### Use Debugger
```bash
bun --inspect test tests/admin.test.ts
```

## 🐛 Common Issues

### MongoDB Connection Timeout
```bash
# Check MONGO_URI in .env.development
echo $MONGO_URI

# Ensure MongoDB is accessible
```

### Port Already in Use
```bash
# Kill port 4000
./scripts/kill-port.sh 4000
```

### Test Data Conflicts
```bash
# Tests use unique data generators
# If issues persist, clean test data from database
```

### Environment Variables
```bash
# Verify admin credentials
echo $ADMIN_CREDENTIALS_EMAIL
echo $ADMIN_CREDENTIALS_PASSWORD
```

## 📈 Test Output Example

```
Admin API
  POST /api/admin/login
    ✓ should login with valid credentials
    ✓ should reject invalid credentials
    ✓ should reject missing credentials
  GET /api/admin/verify
    ✓ should verify valid token
    ✓ should reject invalid token

Maids API
  GET /api/maids
    ✓ should return a list of maids
  POST /api/maids/register
    ✓ should register a new maid with valid data
    ✓ should reject duplicate email

Bookings API
  GET /api/bookings
    ✓ should return a list of bookings
  POST /api/bookings
    ✓ should create a new booking with valid data

✅ 44 tests passed in 12.5s
```

## 🔄 CI/CD Integration

### GitHub Actions
```yaml
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: oven-sh/setup-bun@v1
      - run: cd apps/server && bun install
      - run: cd apps/server && bun test
```

### Pre-commit Hook
```bash
# .husky/pre-commit
cd apps/server && bun test
```

## 📚 Resources

- [Bun Test Documentation](https://bun.sh/docs/cli/test)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Testing Best Practices](https://testingjavascript.com/)

## 🎉 Next Steps

1. Add integration tests for Socket.IO
2. Add more controller integration tests
3. Add performance/load tests
4. Add E2E tests with frontend
5. Set up test coverage reporting

---

**Happy Testing! 🧪**

