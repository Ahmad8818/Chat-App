# Chat App

A real-time chat application built with Next.js and TypeScript — a focused project on messaging UI, live updates and a clean component structure.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## How it fits together

```mermaid
flowchart LR
    U1["User"] --> APP["Next.js app<br/>App Router · src/"]
    U2["User"] --> APP
    APP --> MAIL["Email templates<br/>emails/"]
```

## What is inside

- Real-time messaging interface built with Next.js (App Router)
- Component library setup with shadcn/ui (`components.json`)
- Email templates in `emails/` for account and notification mails
- TypeScript throughout, with ESLint and PostCSS/Tailwind styling

## Running locally

1. Clone the repository and install dependencies.
2. Copy the environment template to `.env.local` and fill in the values the app asks for.
3. Run the dev server and open the app in the browser.
