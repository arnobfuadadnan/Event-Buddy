
---

# Event Buddy - Frontend

**Event Buddy** is a modern web application to manage and register for events, built with **Next.js** and **TailwindCSS**.
    It is a modern web application designed to streamline event management, enabling users to register for events and stay updated with upcoming activities. Built with Next.js and TailwindCSS, Event Buddy offers a user-friendly interface that enhances the event registration experience.
---

## **Tech Stack**

* **Next.js**: React-based framework for SSR and static site generation.
* **TailwindCSS**: Utility-first CSS framework.
* **TypeScript**: Statically typed JavaScript superset.

---

## **Installation**

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Shamiul-alim/Event-Buddy.git
   cd Event-Buddy
   ```

2. **Install dependencies:**

   ```bash
   -pnpm i axios
   -pnpm i @tanstack/react-query
   -pnpm i framer-motion
   -pnpm i react-hot-toast
   -pnpm i lucide-react
   -pnpm i @radix-ui/react-slot
   -pnpm i @radix-ui/react-select
   -pnpm i class-variance-authority
   -pnpm i jwt-decode
   ```

   If you don't have **pnpm** installed, run:

   ```bash
   npm install -g pnpm
   ```
   * **Package Installation**
    ```bash
    pnpm i 
    ```

3. **Set up environment variables:**
   Create a `.env` file in the root of the project and set the necessary variables. Refer to `.env.example` for guidance.

---

## **Available Scripts**

* **Development**:

  ```bash
  pnpm dev
  ```

  Starts the server at `http://localhost:3000`.

* **Build**:

  ```bash
  pnpm build
  ```

  Creates a production build.

* **Start Production**:

  ```bash
  pnpm start
  ```

---

## **Configuration**

* `NEXT_PUBLIC_API_URL`: Backend API URL.
* `NEXT_PUBLIC_APP_NAME`: The name of the app.

---
