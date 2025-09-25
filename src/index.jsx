import { Auth0Provider } from "@auth0/auth0-react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { getConfig } from "./config";
import "./index.css";

const onRedirectCallback = (appState) => {
  // Instead of using history.push, use window.location to avoid potential routing issues
  const targetUrl = appState?.returnTo || window.location.pathname;
  window.history.replaceState({}, document.title, targetUrl);
};

const config = getConfig();

const providerConfig = {
  domain: config.domain,
  clientId: config.clientId,
  onRedirectCallback,
  authorizationParams: {
    redirect_uri: window.location.origin,
    ...(config.audience ? { audience: config.audience } : null),
  },
  useRefreshTokens: true,
  cacheLocation: "localstorage",
};

const root = createRoot(document.getElementById("root"));
root.render(
  <Auth0Provider {...providerConfig}>
    <App />
  </Auth0Provider>
);
