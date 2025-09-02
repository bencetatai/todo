import { ErrorBoundary as RB } from "react-error-boundary";

function Fallback({ error, resetErrorBoundary }: { error: Error; resetErrorBoundary: () => void }) {
  return (
    <div style={{ border: "1px solid red", padding: 12 }}>
      <strong>Something went wrong:</strong>
      <pre>{error.message}</pre>
      <button onClick={resetErrorBoundary}>Try again</button>
    </div>
  );
}

export default function ErrorBoundary({ children }: { children: React.ReactNode }) {
  return <RB FallbackComponent={Fallback}>{children}</RB>;
}
