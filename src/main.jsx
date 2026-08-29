import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Provider } from "react-redux";
import { store } from "./app/store";
import { AuthProvider } from './context/AuthContext'
import "./api/interceptor";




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
      <Provider  store={store}>
        
        <AuthProvider>
             <App />
        </AuthProvider>
      </Provider>
    </React.StrictMode>
  );
}

startApp();