# Quick Start - Testing & Demonstration

## 60-Second Setup

```bash
npm install
npm run build
```

If both succeed ✅, you're ready to demo!

---

## Testing Checklist (Run in Order)

```bash
# 1. Lint check
npm run lint
# Expected: ✅ No errors

# 2. Format check
npm run format:check
# Expected: ✅ All formatted correctly

# 3. Run tests
npm test
# Expected: ✅ 40 tests passing, coverage shown

# 4. Complete pipeline
npm run build
# Expected: ✅ All three above checks pass
```

---

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: TaskFlow CI with GitHub Actions"
git remote add origin https://github.com/YOUR-USERNAME/taskflow-ci.git
git branch -M main
git push -u origin main
```

**Then:** Go to GitHub Actions tab and watch workflow execute

---

## Monitoring Workflow

1. Visit: `https://github.com/YOUR-USERNAME/taskflow-ci`
2. Click **Actions** tab
3. Click latest workflow run
4. Watch 3 Node versions run in parallel
5. All should complete with ✅

**Expected time:** 2-3 minutes for first run, 1-2 minutes cached

---

## Demo Points

✅ **Local Validation:** Show `npm run build` passing  
✅ **Git Push:** Show code going to GitHub  
✅ **Workflow Triggered:** Show Actions tab running  
✅ **Matrix Testing:** Show Node 18, 20, 22 in parallel  
✅ **Success:** Show all jobs completed ✅  
✅ **Artifacts:** Show coverage reports uploaded

---

## Expected Output

### Successful npm run build

```
npm run lint
✓ ESLint found 0 errors

npm run format:check
✓ All files formatted correctly

npm test
PASS tests/taskController.test.js
✓ 40 tests passed

All checks passed! ✅
```

### Successful GitHub Actions Run

```
Continuous Integration / CI Pipeline
✓ Node.js 18.x - Passed (2m 34s)
✓ Node.js 20.x - Passed (2m 41s)
✓ Node.js 22.x - Passed (2m 38s)

✅ All jobs completed successfully
```

---

## Common Commands

| Command                | Purpose                  |
| ---------------------- | ------------------------ |
| `npm install`          | Install dependencies     |
| `npm start`            | Start server (port 3000) |
| `npm test`             | Run tests with coverage  |
| `npm run lint`         | Check code quality       |
| `npm run format`       | Fix formatting           |
| `npm run format:check` | Check formatting         |
| `npm run build`        | Run all checks           |
| `npm run coverage`     | Detailed coverage report |

---

## Video Recording Tips

**Duration:** 4-5 minutes  
**Include:**

1. Show npm commands running locally (1 min)
2. Show all checks passing (1 min)
3. Git push to GitHub (30 sec)
4. GitHub Actions running (2 min)
5. Success and artifacts (30 sec)

**Tools:** OBS Studio (free) or built-in screen recording

---

## Submission Items

- [ ] GitHub repository URL
- [ ] Demo video (4-5 min) OR screenshot sequence
- [ ] Project folder with .github/workflows/ci.yml
- [ ] README.md (already complete)

---

## Troubleshooting

| Problem                  | Solution                                   |
| ------------------------ | ------------------------------------------ |
| `npm install` fails      | Delete node_modules/ and try again         |
| Tests fail locally       | Run `npm run lint` first, fix errors       |
| Workflow doesn't trigger | Ensure repository is public                |
| npm audit reports issues | This is expected, workflow continues       |
| Slow workflow            | First run is slow, cached runs are 1-2 min |

---

## Success Indicators ✅

- All npm commands complete without errors
- GitHub workflow runs across 3 Node versions
- All jobs show green checkmarks
- Coverage artifacts appear
- No failing steps in workflow

**You're ready to submit!** 🎉
