📄 Contracts Management App

A React-based web application to manage contracts, upload files, and view contract details. Built with modern state management, clean UI, and responsive design.


🚀 Features

User authentication (mocked with context).
Dashboard with contract listing and details.
File upload modal with success/error handling.
Sidebar & Topbar navigation.
Pagination and filtering utilities.
Responsive, modern UI.

/public
  contracts.json              
/src
  /components                 # Reusable UI components
    Sidebar.jsx
    Topbar.jsx
    ContractTable.jsx
    Pagination.jsx
    UploadModal.jsx
    ClauseCard.jsx
    Badge.jsx
  /contexts                   # Global state with Context API
    AuthContext.jsx
    ContractsContext.jsx
  /hooks
    useFetchContracts.js      # Custom hook for fetching contracts
  /pages                      # Application pages
    LoginPage.jsx
    DashboardPage.jsx
    ContractDetailPage.jsx
  /utils
    date.js                   # Date formatting helper
    filters.js                 # Filtering utility functions
  App.jsx
  main.jsx
  index.css
README.md


🛠️ Tech Stack

Frontend: React + Vite
Styling: Tailwind CSS
Icons: lucide-react
State Management: React Context API
Deployment: Vercel


⚙️ Setup Instructions

Clone the repo:

git clone 
cd contracts-app


Install dependencies:
npm install


Run the project locally:
npm run dev


Build for production:
npm run build


📌 Assumptions

Authentication is simplified and stored in context (no backend).

File uploads are simulated (random success/error, no actual backend).

Contracts data is fetched from a static contracts.json file.

The focus is on frontend UI/UX, not backend persistence.
