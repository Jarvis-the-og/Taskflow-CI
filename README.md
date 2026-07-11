# TaskFlow CI

![Node.js](https://img.shields.io/badge/Node.js-18%2C%2020%2C%2022-green)
![Express](https://img.shields.io/badge/Express-4.x-lightgrey)
![Jest](https://img.shields.io/badge/Jest-29.x-red)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-Enabled-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

A production-quality REST API demonstrating advanced Continuous Integration practices with GitHub Actions.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running Locally](#running-locally)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Linting](#linting)
- [Formatting](#formatting)
- [GitHub Actions CI/CD](#github-actions-cicd)
- [CI Pipeline Workflow](#ci-pipeline-workflow)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

**TaskFlow CI** is a lightweight, production-ready Node.js + Express REST API designed to showcase comprehensive CI/CD practices using GitHub Actions. While the API itself provides basic task management functionality, the primary focus is on demonstrating professional development workflows including automated testing, code quality checks, and multi-version compatibility testing.

### Key Highlights

- **Clean Architecture**: Modular separation of concerns with controllers, routes, services, and data layers
- **Comprehensive Testing**: Full test suite with Jest and Supertest, including edge cases
- **Code Quality**: ESLint and Prettier for consistent code style
- **CI/CD Excellence**: Automated workflows with matrix testing across Node.js versions
- **Production Ready**: Error handling, validation, and proper HTTP status codes

---

## Features

- ✅ RESTful API with standard CRUD operations
- ✅ In-memory data storage (no database required)
- ✅ Comprehensive request validation
- ✅ Proper error handling and HTTP status codes
- ✅ Health check endpoint
- ✅ 100% test coverage for critical paths
- ✅ Automated code quality checks
- ✅ Multi-version compatibility testing (Node 18, 20, 22)
- ✅ Security scanning with npm audit
- ✅ Automated artifact uploading

---

## Technology Stack

| Technology         | Version    | Purpose                |
| ------------------ | ---------- | ---------------------- |
| **Node.js**        | 18, 20, 22 | Runtime environment    |
| **Express**        | 4.18+      | Web framework          |
| **Jest**           | 29.7+      | Testing framework      |
| **Supertest**      | 6.3+       | HTTP assertion library |
| **ESLint**         | 9.9+       | Code linting           |
| **Prettier**       | 3.3+       | Code formatting        |
| **GitHub Actions** | Latest     | CI/CD automation       |

---

## Project Structure

```
taskflow-ci/
├── .github/
│   └── workflows/
│       └── ci.yml                 # GitHub Actions CI pipeline
├── src/
│   ├── app.js                    # Express application setup and middleware
│   └── server.js                 # Server initialization and startup
├── routes/
│   └── taskRoutes.js             # API route definitions
├── controllers/
│   └── taskController.js         # Request handlers and business logic
├── data/
│   └── tasks.js                  # In-memory data layer and CRUD operations
├── tests/
│   └── taskController.test.js    # Comprehensive test suite
├── package.json                  # Dependencies and scripts
├── .prettierrc                   # Prettier configuration
├── eslint.config.js              # ESLint configuration
├── .gitignore                    # Git ignore rules
└── README.md                     # Project documentation
```

### Architecture Overview

```
┌─────────────────┐
│   HTTP Request  │
└────────┬────────┘
         │
    ┌────▼────┐
    │ Server  │ (src/server.js)
    └────┬────┘
         │
    ┌────▼────┐
    │   App   │ (src/app.js - Middleware, Routes, Error Handling)
    └────┬────┘
         │
    ┌────▼────┐
    │ Routes  │ (routes/taskRoutes.js - URL Routing)
    └────┬────┘
         │
    ┌────▼────┐
    │Control- │ (controllers/taskController.js - Business Logic)
    │  lers   │
    └────┬────┘
         │
    ┌────▼────┐
    │  Data   │ (data/tasks.js - Data Access Layer)
    │ Layer   │
    └─────────┘
```

---

## Installation

### Prerequisites

- Node.js >= 18.0.0
- npm or yarn
- Git

### Setup Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/taskflow-ci.git
   cd taskflow-ci
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Verify installation**
   ```bash
   npm run build
   ```

---

## Running Locally

### Start the development server

```bash
npm start
```

The API will be available at `http://localhost:3000`

### Environment Variables

| Variable   | Default     | Description        |
| ---------- | ----------- | ------------------ |
| `PORT`     | 3000        | Server port number |
| `NODE_ENV` | development | Environment mode   |

### Example: Running on a custom port

```bash
PORT=4000 npm start
```

---

## API Endpoints

### Base URL

```
http://localhost:3000/api
```

### Endpoints

| Method | Endpoint     | Description              | Request Body                                      |
| ------ | ------------ | ------------------------ | ------------------------------------------------- |
| GET    | `/tasks`     | Retrieve all tasks       | -                                                 |
| GET    | `/tasks/:id` | Retrieve a specific task | -                                                 |
| POST   | `/tasks`     | Create a new task        | `{ title, description?, priority? }`              |
| PUT    | `/tasks/:id` | Update an existing task  | `{ title?, description?, priority?, completed? }` |
| DELETE | `/tasks/:id` | Delete a task            | -                                                 |

### Example Requests

#### Get All Tasks

```bash
curl http://localhost:3000/api/tasks
```

**Response:**

```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "id": 1,
      "title": "Setup GitHub Actions workflow",
      "description": "Configure CI pipeline with matrix strategy",
      "completed": false,
      "priority": "high",
      "createdAt": "2024-01-15T10:00:00Z"
    }
  ]
}
```

#### Create a Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "priority": "high"
  }'
```

#### Update a Task

```bash
curl -X PUT http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{
    "completed": true,
    "priority": "low"
  }'
```

#### Delete a Task

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

### Health Check

```bash
curl http://localhost:3000/health
```

---

## Testing

### Run All Tests with Coverage

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Generate Coverage Report

```bash
npm run coverage
```

Coverage reports are generated in the `coverage/` directory. Open `coverage/lcov-report/index.html` in a browser to view detailed coverage information.

### Test Coverage

The test suite includes:

- ✅ GET /tasks - Retrieve all tasks
- ✅ GET /tasks/:id - Retrieve task by ID
- ✅ POST /tasks - Create new task
- ✅ PUT /tasks/:id - Update existing task
- ✅ DELETE /tasks/:id - Delete task
- ✅ Invalid ID handling (non-numeric, non-existent)
- ✅ Missing request body validation
- ✅ 404 responses for undefined routes
- ✅ Input validation (title length, priority values)

---

## Linting

### Run ESLint

```bash
npm run lint
```

ESLint configuration enforces:

- No unused variables
- Prefer const over let
- No var declarations
- Consistent code style
- Best practices for Node.js development

### Linting Rules

Key rules configured in `eslint.config.js`:

- `no-unused-vars`: Error (with exception for `_` prefix)
- `prefer-const`: Error
- `no-var`: Error
- `prefer-arrow-callback`: Warn
- `object-shorthand`: Warn

---

## Formatting

### Format Code with Prettier

```bash
npm run format
```

### Check Formatting (without modifying files)

```bash
npm run format:check
```

### Prettier Configuration

- Semicolons: Enabled
- Quote style: Single quotes
- Tab width: 2 spaces
- Print width: 100 characters
- Trailing commas: ES5
- Arrow parentheses: Always

---

## GitHub Actions CI/CD

This project uses GitHub Actions for automated continuous integration. The workflow ensures code quality and compatibility across multiple Node.js versions.

### Workflow Triggers

The CI pipeline automatically runs on:

1. **Push to main branch** - Every commit to main triggers the pipeline
2. **Push to develop branch** - Every commit to develop triggers the pipeline
3. **Pull Requests to main** - Every PR targeting main triggers the pipeline

### Workflow Features

- **Matrix Strategy**: Tests against Node.js 18, 20, and 22
- **Dependency Caching**: npm dependencies are cached for faster builds
- **Automated Quality Checks**: Linting, formatting, and type checking
- **Test Execution**: Full test suite with coverage reporting
- **Security Scanning**: npm audit for vulnerability detection
- **Artifact Storage**: Coverage reports uploaded for 30 days

### Viewing Workflow Results

After pushing to GitHub:

1. Navigate to your repository on GitHub
2. Click on the **Actions** tab
3. Select the latest workflow run
4. View detailed results for each job and step

### Required GitHub Permissions

For the workflow to function correctly, ensure your repository has:

- Actions enabled (read)
- Packages enabled (optional, for artifact storage)

---

## CI Pipeline Workflow

The CI pipeline executes the following steps in order:

```mermaid
flowchart TD
    A[Push/PR Trigger] --> B{Checkout Code}
    B --> C[Setup Node.js Matrix]
    C --> D[Install Dependencies]
    D --> E[Run ESLint]
    E --> F[Check Prettier Formatting]
    F --> G[Run Jest Tests]
    G --> H[Generate Coverage Report]
    H --> I[Run Build]
    I --> J[Security Audit]
    J --> K{All Checks Pass?}
    K -->|Yes| L[Upload Coverage Artifacts]
    K -->|No| M[Pipeline Failed ❌]
    L --> N[Pipeline Successful ✅]

    style A fill:#e1f5ff
    style N fill:#c8e6c9
    style M fill:#ffcdd2
```

### Pipeline Steps Explained

1. **Checkout Repository**: Fetches the latest code from the repository
2. **Setup Node.js**: Configures Node.js runtime with version matrix (18, 20, 22)
3. **Cache Dependencies**: Caches npm modules to speed up subsequent runs
4. **Install Dependencies**: Runs `npm ci` for clean, reproducible installs
5. **ESLint**: Static code analysis to catch errors and enforce style
6. **Prettier**: Ensures consistent code formatting
7. **Jest Tests**: Executes all unit tests with coverage reporting
8. **Coverage**: Generates detailed test coverage reports
9. **Build**: Runs lint, format check, and tests together
10. **npm Audit**: Scans for security vulnerabilities
11. **Upload Artifacts**: Stores coverage reports for later analysis

### Multi-Version Testing

The pipeline tests against three Node.js versions to ensure compatibility:

```
┌─────────────┐  ┌─────────────┐  ┌─────────────┐
│ Node.js 18  │  │ Node.js 20  │  │ Node.js 22  │
│  ✅ Passed  │  │  ✅ Passed  │  │  ✅ Passed  │
└─────────────┘  └─────────────┘  └─────────────┘
```

This ensures the API works across current LTS versions and the latest stable release.

---

## Scripts

| Script         | Command                | Description                          |
| -------------- | ---------------------- | ------------------------------------ |
| `start`        | `npm start`            | Start the server in production mode  |
| `dev`          | `npm run dev`          | Start the server in development mode |
| `test`         | `npm test`             | Run Jest tests with coverage         |
| `test:watch`   | `npm run test:watch`   | Run tests in watch mode              |
| `lint`         | `npm run lint`         | Run ESLint on all files              |
| `format`       | `npm run format`       | Format code with Prettier            |
| `format:check` | `npm run format:check` | Check formatting without modifying   |
| `build`        | `npm run build`        | Run lint, format check, and tests    |
| `coverage`     | `npm run coverage`     | Generate verbose coverage report     |

### Build Process

The `build` script chains multiple quality checks:

```bash
npm run lint           # Check for code issues
npm run format:check   # Verify formatting
npm test               # Run test suite
```

All three must pass for the build to succeed.

---

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request to the `main` branch

### Development Workflow

```bash
# Install dependencies
npm install

# Make changes to code

# Run linting
npm run lint

# Format code
npm run format

# Run tests
npm test

# Run build to verify everything passes
npm run build
```

---

## Future Improvements

Potential enhancements for this project:

- [ ] Add database integration (PostgreSQL/MongoDB)
- [ ] Implement user authentication and authorization
- [ ] Add request rate limiting
- [ ] Implement API versioning
- [ ] Add request/response logging
- [ ] Integrate with Swagger/OpenAPI for documentation
- [ ] Add integration tests
- [ ] Implement CI/CD deployment to staging/production
- [ ] Add Docker containerization
- [ ] Implement health checks with dependencies
- [ ] Add metrics and monitoring
- [ ] Set up automated dependency updates (Dependabot)
- [ ] Add pull request templates
- [ ] Implement semantic versioning and changelog

---

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

---

## Testing and Demonstrating the Workflow

### Prerequisites for Local Testing

Ensure you have:

- Git installed
- Node.js 18+ installed
- A GitHub account
- GitHub CLI (optional but recommended)

### Step 1: Local Verification Before Pushing

Before pushing to GitHub, verify all checks pass locally:

```bash
# Install dependencies
npm install

# Run linting
npm run lint

# Check code formatting
npm run format:check

# Run all tests with coverage
npm test

# Run complete build pipeline
npm run build
```

All commands should complete successfully with no errors.

### Step 2: Push to GitHub Repository

```bash
# Initialize git repository (if not already done)
git init
git add .
git commit -m "Initial commit: TaskFlow CI with GitHub Actions"

# Add remote repository
git remote add origin https://github.com/YOUR-USERNAME/taskflow-ci.git

# Push to main branch
git branch -M main
git push -u origin main
```

### Step 3: Monitor the Workflow on GitHub

1. **Navigate to GitHub Actions:**
   - Go to your repository on GitHub.com
   - Click the **Actions** tab at the top

2. **View Workflow Run:**
   - You'll see your commit push triggered the "Continuous Integration" workflow
   - Click on the workflow run to see detailed progress

3. **Monitor Execution:**
   - Watch as the workflow runs through each job and step
   - The matrix strategy will create 3 parallel jobs (Node 18, 20, 22)
   - Each job runs ~2-3 minutes depending on dependency installation

### Step 4: Interpreting Results

**Successful Run Indicators:**

- ✅ All 3 Node.js versions show "Passed"
- ✅ Green checkmarks next to all steps
- ✅ Artifacts uploaded (coverage reports)
- ✅ No failed steps or errors

**Workflow Results Show:**

- ESLint results for code quality
- Prettier formatting validation
- Jest test results with coverage metrics
- npm audit security report
- Build success confirmation
- Artifact storage confirmation

### Step 5: Create Demo Video Demonstrating Workflow

**Option A: Screen Recording (Recommended)**

Tools: OBS Studio, Camtasia, or native tools

- Windows: Use built-in Windows 10/11 Game Bar (Win+G)
- Mac: Use QuickTime
- Linux: Use SimpleScreenRecorder or OBS Studio

**Recording Steps:**

1. **Setup Phase (30 seconds)**

   ```bash
   # Show project structure
   ls -la
   cat package.json
   cat .github/workflows/ci.yml
   ```

2. **Local Testing Phase (1 minute)**

   ```bash
   npm install
   npm run lint      # Show linting passes
   npm run test      # Show tests pass with coverage
   npm run format:check  # Show formatting passes
   npm run build     # Show complete build succeeds
   ```

3. **Push Phase (30 seconds)**

   ```bash
   git status
   git add .
   git commit -m "Demo commit for GitHub Actions"
   git push origin main
   ```

4. **GitHub Actions Monitoring (2-3 minutes)**
   - Open browser to GitHub Actions tab
   - Show workflow running
   - Show matrix strategy creating 3 jobs
   - Watch as jobs complete
   - Show coverage artifacts uploaded
   - Show final success message

**Video Checklist:**

- ✅ Show initial project structure
- ✅ Demonstrate local npm commands
- ✅ Show all tests passing
- ✅ Show linting passing
- ✅ Show formatting valid
- ✅ Perform git push
- ✅ Monitor GitHub Actions workflow
- ✅ Show multi-version testing (Node 18, 20, 22)
- ✅ Display successful completion

**Recording Tips:**

- Keep recording under 5 minutes total
- Narrate what's happening
- Pause on key results
- Highlight the parallel matrix jobs
- Show the coverage artifacts at the end

**Option B: Step-by-Step Screenshots**

If video is not feasible, capture screenshots:

1. Local environment with all tests passing
2. Git push command
3. GitHub Actions triggered
4. Workflow running (showing matrix strategy)
5. All jobs completed successfully
6. Coverage artifacts uploaded

### Step 6: Verify Test Coverage

After workflow completes:

1. **View Coverage Artifacts:**
   - In GitHub Actions, find the "Upload coverage reports" step
   - Click on "coverage-report-node-20" artifact
   - Download and extract the artifact
   - Open `coverage/lcov-report/index.html` in browser
   - Review detailed coverage statistics

2. **Expected Coverage Metrics:**
   - Functions: 100% for all core modules
   - Branches: >85% coverage
   - Lines: >90% coverage
   - Statements: >90% coverage

### Demonstration Checklist

- [ ] Local environment set up correctly
- [ ] All npm dependencies installed
- [ ] `npm run lint` passes with no errors
- [ ] `npm run format:check` passes with no changes needed
- [ ] `npm test` passes with 40+ tests passing
- [ ] `npm run build` succeeds completely
- [ ] Repository pushed to GitHub
- [ ] GitHub Actions workflow triggered
- [ ] All 3 Node.js versions (18, 20, 22) complete successfully
- [ ] Coverage artifacts uploaded and accessible
- [ ] Test results visible in workflow summary
- [ ] Security audit runs and reports findings
- [ ] Demo video or screenshots captured
- [ ] README documentation reviewed

### Common Issues and Solutions

**Issue: Workflow doesn't trigger after push**

- Solution: Verify `.github/workflows/ci.yml` exists and is valid YAML
- Check: GitHub Actions must be enabled in repository settings

**Issue: Tests fail in GitHub Actions but pass locally**

- Solution: Common causes - Node version mismatch, missing dependencies
- Check: Ensure `npm ci` is used (not `npm install`) for reproducible builds
- Verify: Your `.gitignore` isn't excluding necessary files

**Issue: Artifact upload fails**

- Solution: Ensure coverage directory is generated during test run
- Check: `npm test` output includes coverage/ directory creation

**Issue: npm audit reports vulnerabilities**

- Solution: This is expected - the workflow is set to `continue-on-error: true`
- This allows the build to pass while still reporting vulnerabilities
- Run: `npm audit fix` locally to resolve security issues

### Performance Optimization Tips

**Reduce Workflow Execution Time:**

1. **Use Node.js caching:**
   - Already configured in workflow (cache: "npm")
   - First run: ~3-4 min, Subsequent runs: ~1-2 min

2. **Only upload artifacts for one matrix version:**
   - Currently set to Node 20 only (reduces artifact storage)
   - Modify `if: matrix.node-version == 20` to upload for all versions

3. **Run tests in parallel:**
   - Matrix strategy already runs Node versions in parallel
   - Each version runs independently

---

## Support

For questions or support, please open an issue on GitHub.

---

**Built with ❤️ by DevOps enthusiasts for the developer community.**
