# IBDP Computer Science Teacher Site

A deployable Next.js App Router website for delivering the IBDP Computer Science 2025 syllabus, first assessment 2027.

## Generic login

- Username: `ibcswebsite`
- Password: `Welcome@2020`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build

```bash
npm run build
npm start
```

## Railway deployment

1. Push this folder to GitHub.
2. Create a new Railway project.
3. Choose Deploy from GitHub Repo.
4. Railway will detect Next.js automatically.
5. Use these commands if Railway asks:
   - Install command: `npm install`
   - Build command: `npm run build`
   - Start command: `npm start`
