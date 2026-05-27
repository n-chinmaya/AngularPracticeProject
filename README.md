# Setup & Getting Started

This README describes how to prepare, run, build and troubleshoot the project. For full architecture and developer guidance see `README_FULL.md`.

Prerequisites
- Node.js 16+ (install via nvm recommended)
- npm (bundled with Node) or yarn
- Optional: Docker (for container builds)

Quick setup
1. Clone the repo and enter the project folder:
```bash
git clone <repo-url>
cd /Users/narmdeshwarlal/AngularDemo/my-app
```
2. Install dependencies:
```bash
npm install
# or
# yarn install
```
3. Start development server (watch mode):
```bash
npm start
```
Open http://localhost:4200 in your browser.

Build for production
```bash
npm run build
# Output will be in the `dist/` folder (configured by angular.json)
```

Run tests
```bash
npm test
```

Lint
```bash
npm run lint
```

Environment & configuration
- Environment-specific values can be added to the build or injected at runtime. This project uses in-memory data by default; to connect to an API, update `src/app/services/student.service.ts`.

Common issues & fixes
- "Missing module" or import errors: verify relative import paths and component `imports` when using standalone components.
- Forms not working: ensure `FormsModule` is present in the component `imports` array.
- Port already in use: change port or stop the process using the port.

Example: check Node version and install with nvm
```bash
node -v
# if not 16+, install and use nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.5/install.sh | bash
source ~/.zshrc
nvm install 16
nvm use 16
```

Docker (optional)
Create a Dockerfile and build image:
```bash
docker build -t student-dashboard:latest .
docker run -p 4200:4200 student-dashboard:latest
```

Next steps
- Read `README_FULL.md` for architecture, coding patterns, component responsibilities, and extension guides.

If you want, I can also: create a `docker-compose.yml`, add an environment example file, or update the `package.json` scripts. Which would you like next?
