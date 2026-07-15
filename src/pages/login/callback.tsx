import { LoginCallback } from "@okta/okta-react";

export default function Callback() {
  return <LoginCallback />;
}

//This page handles the redirect from Okta after successful authentication.
// LoginCallback automatically:

// Reads the authorization code/tokens
// Stores them
// Completes authentication
// Redirects the user back into the app