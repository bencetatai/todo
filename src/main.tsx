import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TodosProvider } from "./TodosContext";
import ErrorBoundary from "./ErrorBoundary";

const qc = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}>
      <ErrorBoundary>
        <TodosProvider>
          <App />
        </TodosProvider>
      </ErrorBoundary>
    </QueryClientProvider>
  </React.StrictMode>
);
