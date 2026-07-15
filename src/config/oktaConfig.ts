import { OktaAuth } from "@okta/okta-auth-js";

const issuer = process.env.NEXT_PUBLIC_OKTA_ISSUER;
const clientId = process.env.NEXT_PUBLIC_OKTA_CLIENT_ID;
const redirectUri = process.env.NEXT_PUBLIC_OKTA_REDIRECT_URI;

if (!issuer || !clientId || !redirectUri) {
  throw new Error("Missing Okta environment variables");
}

export const oktaAuth = new OktaAuth({
  issuer,
  clientId,
  redirectUri,
  scopes: ["openid", "profile", "email"],
});