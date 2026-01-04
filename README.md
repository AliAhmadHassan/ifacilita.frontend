# iFacilita Frontend

Angular frontend for iFacilita, the platform that automates real estate buy/sell workflows. This UI supports the full client journey from onboarding and data capture to document signing and transaction status tracking.

## Overview
- Single Page Application for buyers, sellers, and internal operators.
- Real-time updates and notifications from backend services.
- Document upload, validation, and status tracking.
- Rich UX for multi-step forms and complex transaction flows.
- Progressive Web App support for an installable, offline-ready experience.

## Architecture
- Angular 10 application with SCSS styling and a modular structure.
- Feature folders for landing, registration, and logged-in flows.
- Shared components and services for reuse and consistency.
- Models and services for typed data access and API integration.
- Central routing module for navigation and guardable flows.

## Technologies and stack
- Angular 10 + TypeScript 3.9.
- Angular Service Worker (PWA) with `ngsw-config.json`.
- Firebase (messaging) via `@angular/fire`.
- SignalR client for real-time communication.
- Bootstrap 4 + ng-bootstrap + ngx-bootstrap.
- ngx-mask for input masking, ngx-dropzone for uploads.
- ngx-toastr for notifications and ngx-spinner for loading states.
- CPF/CNPJ validator for Brazilian document validation.
- Karma/Jasmine for unit tests, Protractor for e2e tests.

## Repository structure
- `src/app`: application code and feature modules.
- `src/assets`: static assets and branding.
- `src/environments`: environment-specific configs.
- `e2e`: end-to-end tests.
- `landpage`: marketing/landing page artifacts.

## Scripts
- `npm run start`: local development server.
- `npm run build`: production build.
- `npm run test`: unit tests.
- `npm run e2e`: end-to-end tests.

---

If you are a recruiter, this repository demonstrates experience with:
- building complex Angular SPAs with modular architecture;
- real-time UX patterns and PWA-ready frontends;
- integration with authentication, messaging, and backend APIs;
- UI/UX for document-heavy, multi-step business processes.
