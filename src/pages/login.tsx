import { useOktaAuth } from "@okta/okta-react";

export default function Login() {
  const { oktaAuth } = useOktaAuth();

  const handleLogin = async () => {
    await oktaAuth.signInWithRedirect(); //signInWithRedirect() sends the user to the Okta-hosted login page.
  };

  return (
    <div>
      <h1>Login</h1>

      <button onClick={handleLogin}>
        Login with Okta
      </button>
    </div>
  );
}