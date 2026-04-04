###deploy - https://finsight-omega.vercel.app/ 
# FinSight - Personal Finance Dashboard

A modern, responsive personal finance management application built with React. Track your income, expenses, budgets, and savings goals with an intuitive dashboard featuring interactive charts and real-time insights.

## Features

### Dashboard
- **Financial Overview**: View total balance, income, expenses, and savings rate
- **Balance Trend**: 6-month line chart showing balance progression
- **Spending Breakdown**: Pie chart visualizing expenses by category
- **Budget Management**: Set and monitor spending caps for different categories

### Transactions
- **Full CRUD Operations**: Add, view, edit, delete, and duplicate transactions
- **Categorization**: Organize transactions by type (income/expense) and category
- **Advanced Features**: Mark transactions as important or pinned
- **Export Options**: Download transaction data as CSV or JSON

### Goals & Insights
- **Savings Goals**: Set target amounts and track progress
- **Financial Insights**: Analytics and metrics derived from your data
- **Progress Tracking**: Visual indicators for goal achievement

### User Experience
- **Dark Mode**: Toggle between light and dark themes
- **Responsive Design**: Optimized for desktop and mobile devices
- **Notifications**: In-app alerts for important financial events
- **Role-Based Access**: Viewer and admin user roles
- **Data Persistence**: Automatic saving of your data locally

## Tech Stack

- **Frontend**: React 19 with modern hooks and JSX
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: Redux Toolkit with modular slices
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom glass-morphism effects
- **Charts**: Recharts for data visualization
- **Animations**: Framer Motion for smooth UI transitions
- **Linting**: ESLint with React-specific rules

## Getting Started

### Prerequisites
- Node.js (version ^20.19.0 || >=22.12.0)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd FinSight
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── app/                    # Redux store, hooks, and listeners
├── components/             # Reusable UI components
│   ├── charts/            # Chart components
│   ├── goals/             # Goal-related components
│   ├── layout/            # Layout components (sidebar, navbar, etc.)
│   └── transactions/      # Transaction management components
├── data/                  # Mock data and constants
├── features/              # Redux slices (transactions, budgets, etc.)
├── pages/                 # Main page components
└── utils/                 # Helper functions and utilities
```

## Key Concepts

- **Modular Architecture**: Feature-based organization with Redux slices
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Data Persistence**: Local storage integration for offline functionality
- **Mock Data**: Development-ready sample data (easily replaceable with APIs)
- **Accessibility**: ARIA attributes and keyboard navigation support

## Contributing

This is a personal project for learning and demonstration purposes. Feel free to fork and modify for your own use.

