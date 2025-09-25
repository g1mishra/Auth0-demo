export function getConfig() {
  // Get configuration from environment variables
  const domain = import.meta.env.VITE_AUTH0_DOMAIN;
  const clientId = import.meta.env.VITE_AUTH0_CLIENT_ID;
  const audience = import.meta.env.VITE_AUTH0_AUDIENCE;

  // Validate required environment variables
  if (!domain || !clientId) {
    throw new Error(
      'Missing required Auth0 environment variables. Please check your .env file.'
    );
  }

  return {
    domain,
    clientId,
    ...(audience && audience !== "{your-api-identifier}" ? { audience } : null),
  };
}
