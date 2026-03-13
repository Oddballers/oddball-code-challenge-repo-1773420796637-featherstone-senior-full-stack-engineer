# oddball-code-challenge-repo-1773420796637-featherstone-senior-full-stack-engineer

# Coding Challenge: Secure Patient Directory

## Problem Description
Danielle, this coding challenge is designed for a **Senior Full Stack Engineer** position and is intended to reflect **senior level** expectations in a regulated, enterprise-style environment. The exercise is tailored to the role by emphasizing secure healthcare-style data handling, accessible user experience, scalable API design, and maintainable full stack implementation.

You will build a small full stack application for a secure healthcare data platform scenario: a **Patient Directory Search** tool used by internal staff to quickly find patient records and review a limited, privacy-aware summary.

The challenge is scoped to be completable in **90 minutes**. It focuses primarily on the job description's themes—responsive enterprise applications, secure backend data access, accessibility, performance, and collaboration-ready code structure—while also aligning with likely experience from your background in modern software engineering and full stack delivery.

Your task is to extend the provided starter application so that users can:
- Search patient records by name or sponsor
- Filter records by status
- View summarized patient information in an accessible UI
- Retrieve data through a backend API with clean separation of concerns
- Demonstrate thoughtful handling of security, maintainability, and usability concerns

## Requirements
Implement the following features using the provided starter files.

### Backend
1. Complete the `GET /api/patients` endpoint so it supports:
   - `q`: free-text search across patient name and sponsor name
   - `status`: filter by one of `active`, `inactive`, or `pending`
   - `limit`: maximum number of returned results, default 20, max 50
2. Return results in JSON format:
   - `data`: array of matching patient records
   - `meta`: object containing `total`, `returned`, and applied filters
3. Ensure the endpoint performs basic input validation and returns appropriate HTTP 400 responses for invalid query parameters.
4. Keep implementation readable and production-minded.

### Frontend
1. Build a simple React UI that:
   - Displays a search input
   - Displays a status filter dropdown
   - Calls the backend API on search/filter changes
   - Renders patient results in a clear, accessible table or list
2. Show loading and error states.
3. Include a small summary above the results showing how many records were returned.
4. Ensure the UI uses semantic HTML and accessible labels.

### General
1. Keep the code organized and easy to review.
2. Add brief comments only where they improve clarity.
3. Do not add authentication, cloud infrastructure, or database setup.
4. You may refactor the provided code if helpful, but keep the app runnable.

## Technical Specifications
- Use the provided stack:
  - Backend: Node.js + Express + TypeScript
  - Frontend: React + TypeScript + Vite
- Starter files are included at:
  - `package.json`
  - `tsconfig.json`
  - `src/server.ts`
  - `src/data.ts`
  - `src/client.tsx`
- The starter app uses an in-memory dataset to keep the exercise focused on application design rather than setup.
- You may add files if needed, but the provided files should remain functional.
- Expected API behavior:
  - `GET /api/patients`
  - Example: `/api/patients?q=ann&status=active&limit=10`
- Patient records include:
  - `id`
  - `fullName`
  - `dateOfBirth`
  - `status`
  - `sponsor`
  - `lastUpdated`
- Prioritize correctness, clarity, and pragmatic tradeoffs suitable for a federal healthcare-style application environment.

## Evaluation Criteria
Your submission will be evaluated on:

1. **Correctness**
   - Search, filtering, and limit behavior work as expected
   - API responses are properly structured
   - UI correctly displays data, loading, and errors

2. **Full Stack Design**
   - Clean separation between backend logic and UI concerns
   - Reasonable state management and API integration
   - Maintainable structure suitable for a Senior Full Stack Engineer

3. **Accessibility and UX**
   - Semantic markup
   - Proper labels and understandable interactions
   - Clear result presentation

4. **Code Quality**
   - Readable TypeScript
   - Sensible naming and organization
   - Minimal unnecessary complexity

5. **Senior-Level Judgment**
   - Good validation and edge case handling
   - Thoughtful tradeoffs within a 90-minute scope
   - Evidence of building for secure, regulated, enterprise-style contexts

## Submission Instructions
1. Complete the implementation using the provided starter files.
2. If you add files, keep the project structure straightforward.
3. Submit:
   - Your completed source code
   - A short note describing:
     - What you completed
     - Any tradeoffs or assumptions
     - What you would improve with more time
4. Ensure the project runs with:
   - `npm install`
   - `npm run dev`
5. Do not include starter file contents in your written explanation; just submit the working project.
