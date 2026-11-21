import { createAuthClient } from "@neon/auth";

const env = (import.meta as any).env as Record<string, string | undefined> | undefined;

const authUrl =
  (typeof process !== "undefined" ? process.env["NEON_AUTH_BASE_URL"] : undefined) ||
  env?.["VITE_NEON_AUTH_BASE_URL"] ||
  "https://oauth2.neon.tech";

export const neonAuth = createAuthClient(authUrl);

export async function signInWithNeonGoogle() {
  const currentOrigin =
    typeof window !== "undefined"
      ? `${window.location.protocol}//${window.location.host}`
      : "https://oneworldsolutionsusa.com";

  const callbackURL = `${currentOrigin}/account`;

  try {
    const res = await (neonAuth.signIn as any).social({
      provider: "google",
      callbackURL,
    });
    return res;
  } catch (err: any) {
    console.error("[Neon Auth Error] signInWithNeonGoogle:", err.message);
    throw err;
  }
}

/** Neon Managed Better Auth Email & Password Sign In */
export async function signInWithNeonEmail(email: string, pass: string) {
  try {
    const res = await (neonAuth.signIn as any).email({
      email,
      password: pass,
    });
    return res;
  } catch (err: any) {
    console.error("[Neon Auth Error] signInWithNeonEmail:", err.message);
    throw err;
  }
}

/** Neon Managed Better Auth Email & Password Sign Up */
export async function signUpWithNeonEmail(email: string, pass: string, name?: string) {
  try {
    const res = await (neonAuth.signUp as any).email({
      email,
      password: pass,
      name: name || "Client",
    });
    return res;
  } catch (err: any) {
    console.error("[Neon Auth Error] signUpWithNeonEmail:", err.message);
    throw err;
  }
}

/** Neon Managed Better Auth Sign Out */
export async function signOutNeonUser() {
  try {
    return await neonAuth.signOut();
  } catch (err: any) {
    console.error("[Neon Auth Error] signOutNeonUser:", err.message);
    throw err;
  }
}

/** Get Active Session from Neon Auth */
export async function getNeonSession() {
  try {
    return await neonAuth.getSession();
  } catch (err: any) {
    console.warn("[Neon Auth Notice] getNeonSession:", err);
    return null;
  }
}
