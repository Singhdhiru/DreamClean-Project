# Git Hooks with Husky

This project uses Husky to run automated checks before commits.

## Pre-commit Hook

The pre-commit hook automatically runs before every commit to ensure code quality.

### What It Does

1. **Lint Staged Files** - Runs ESLint on staged files
2. **Run All Tests** - Executes all 48 server tests
3. **Abort on Failure** - Prevents commit if tests fail

### How It Works

```bash
# When you run:
git commit -m "your message"

# Husky automatically runs:
1. bun run lint-staged      # Fix code style
2. cd apps/server && bun test  # Run all tests
3. If tests pass → commit succeeds ✅
4. If tests fail → commit aborted ❌
```

### Example Output

```bash
$ git commit -m "Add new feature"

$ lint-staged
✔ Running tasks for staged files...

🧪 Running server tests...
✓ Admin API tests (11 tests)
✓ Maids API tests (15 tests)
✓ Bookings API tests (18 tests)

 48 pass
 0 fail

✅ All tests passed! Proceeding with commit...
[main abc1234] Add new feature
```

## Benefits

✅ **Catch Bugs Early** - Tests run before code is committed
✅ **Maintain Quality** - Only working code gets committed
✅ **Team Consistency** - Everyone runs same checks
✅ **Prevent Broken Builds** - CI/CD gets clean code

## Skipping Hooks (Not Recommended)

If you absolutely need to skip the pre-commit hook:

```bash
git commit -m "your message" --no-verify
```

⚠️ **Warning**: Only use `--no-verify` in emergencies. It bypasses all quality checks!

## Troubleshooting

### Tests Taking Too Long?

The tests run in ~18 seconds. If this is too slow:

1. **Option 1**: Optimize slow tests
2. **Option 2**: Run only changed tests (requires setup)
3. **Option 3**: Move tests to pre-push hook instead

### Tests Failing?

If tests fail during commit:

```bash
# Fix the failing tests
cd apps/server
bun test

# Once fixed, commit again
git commit -m "your message"
```

### Hook Not Running?

```bash
# Reinstall Husky
bun run prepare

# Make hook executable
chmod +x .husky/pre-commit
```

## Customization

### Add More Checks

Edit `.husky/pre-commit`:

```bash
#!/bin/sh

# Lint staged files
bun run lint-staged

# Run server tests
cd apps/server && NODE_ENV=test bun test

# Add your custom checks here
# Example: Check for console.logs
# grep -r "console.log" apps/server/controllers && exit 1

echo "✅ All checks passed!"
```

### Change to Pre-push Hook

If you want tests to run on push instead of commit:

```bash
# Create pre-push hook
echo '#!/bin/sh
cd apps/server && NODE_ENV=test bun test' > .husky/pre-push

# Make executable
chmod +x .husky/pre-push

# Remove from pre-commit
# Edit .husky/pre-commit and remove test line
```

## Other Hooks Available

Husky supports many Git hooks:

- `pre-commit` - Before commit (current)
- `pre-push` - Before push
- `commit-msg` - Validate commit message
- `post-commit` - After commit
- `post-merge` - After merge

## Configuration

### package.json

```json
{
  "scripts": {
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": "eslint --fix"
  }
}
```

### .husky/pre-commit

```bash
#!/bin/sh
bun run lint-staged
cd apps/server && NODE_ENV=test bun test
```

## Best Practices

✅ **Keep hooks fast** - Under 30 seconds
✅ **Run relevant tests** - Only test changed code
✅ **Provide feedback** - Show progress messages
✅ **Fail gracefully** - Clear error messages
✅ **Document behavior** - Team knows what to expect

## Team Guidelines

1. **Never skip hooks** without good reason
2. **Fix failing tests** before committing
3. **Keep tests fast** so hooks don't slow down workflow
4. **Update hooks** when adding new test suites

## Resources

- [Husky Documentation](https://typicode.github.io/husky/)
- [lint-staged Documentation](https://github.com/okonet/lint-staged)
- [Git Hooks Documentation](https://git-scm.com/docs/githooks)

---

**Automated quality checks for better code! 🎯**
