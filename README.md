# Frontend Assessment

A modern, responsive Product Management and Sales Panel built with React, Redux Toolkit, and Ant Design.

## 🚀 Getting Started

Follow these steps to get the project up and running on your local machine.

### Prerequisites

- **Node.js**: Version 18 or higher recommended.
- **npm** or **yarn** or **pnpm**.

### Installation

1.  **Clone the repository**:

    ```bash
    git clone <repository-url>
    cd frontend_assessment
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

### Development

Run the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Production Build

Create an optimized production bundle:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## 🛠 Project Structure

- `src/assets`: Static assets like icons and images.
- `src/components`: Reusable UI components (Sidebar, ThemeToggle, etc.).
- `src/enum`: Global enumerations (Product statuses, filters).
- `src/pages`: Main application pages and their specific components.
- `src/routes`: Routing configuration using `react-router-dom`.
- `src/store`: Redux store configuration and slices for state management.
- `src/styles`: Global styles and Tailwind CSS configurations.

## ⚙️ How it Works

### State Management

The application uses **Redux Toolkit** for centralized state management:

- `productSlice`: Handles the product catalog, searching, filtering, and order processing.
- `themeSlice`: Manages the application's theme (Light vs. Night Mode).

### Styling & Theming

- **Tailwind CSS**: Used for utility-first styling and layout.
- **Ant Design**: Provides enterprise-grade UI components and base styling.
- **Dynamic Theming**: Swaps between Light and Dark themes using CSS variables and Ant Design's `darkAlgorithm`.

### Key Features

- **Product Catalog**: A large dataset of products with real-time search and status filtering.
- **Responsive Sidebar**: Collapsible navigation with tooltips for icons in compact view.
- **Night Mode**: A fully integrated dark mode accessible via a toggle in the sidebar.
- **Send Gift Flow**: Interactive modals for sending products with form validation.

## 📦 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **UI Library**: Ant Design
- **State**: Redux Toolkit
- **Icons**: Lucide React
- **Styling**: Tailwind CSS
