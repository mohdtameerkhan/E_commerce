import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";




async function enableMocking() {
  if (import.meta.env.DEV) {
    const { worker } = await import("./mocks/browser");
    await worker.start();
  }
}

async function startApp() {
  await enableMocking();

  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      
        <App />
     
    </React.StrictMode>
  );
}

startApp();