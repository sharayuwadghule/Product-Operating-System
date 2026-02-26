# Product Operating System (POS)

A structured platform to build products from idea to scale, based on the "Product Operating System" methodology.

## Features

-   **9-Stage Framework**: Systematically guides you from "Problem Reality" to "Systemization".
-   **Strict Gating**: You cannot advance to the next stage until the current one is complete.
-   **Mandatory Artifacts**: Upload evidence, define ICPs, and write problem statements directly in the app.
-   **Company Operating System**: A dashboard to track your product portfolio.

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```

3.  **Open Browser**
    Navigate to [http://localhost:3000](http://localhost:3000).

## Persistence

-   **Local Mode (Default)**: The app uses your browser's Local Storage to save product progress. You can use it immediately without setting up a backend.
-   **Supabase Mode (Optional)**: A client/schema is prepared in `src/lib/supabase-client.ts` and `supabase/schema.sql` if you wish to enable cloud sync later.

## Tech Stack

-   **Framework**: Next.js 14+ (App Router)
-   **Styling**: Tailwind CSS + Shadcn UI
-   **State Management**: Zustand (Local Persistence)
-   **Icons**: Lucide React
