# TaskFlow — React Multi-Page Task Management App

TaskFlow is a simple multi-page task management application built with React, Vite, React Router and Lucide icons.

## Pages
- Dashboard
- Tasks
- Calendar
- Analytics
- Settings

## Features
- Create, edit and delete tasks
- Task status and priority
- Search and filtering
- Calendar deadlines
- Analytics
- Responsive layout
- Browser-side state (no backend required)

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Git environment workflow

Use three branches:
- `dev` — development
- `test` — testing
- `main` — production

Recommended flow:

```bash
git init
git add .
git commit -m "Initial TaskFlow application"

git branch -M main
git branch dev
git branch test

git switch dev
# make development changes
git add .
git commit -m "Add TaskFlow application"

git switch test
git merge dev

# test locally
npm install
npm run build

git switch main
git merge test
git push -u origin main
```

For the assignment, deploy the production site from `main`.

## Environment Workflow

Development: dev
Testing: test
Production: main
Cloud Platform: Vercel