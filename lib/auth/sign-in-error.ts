/**
 * What the sign-in page says when someone comes back from a sign-in that
 * didn't finish. Neon Auth adds its own `error` to the address we give it
 * (`?error=GOOGLE&error=access_denied`), so the value can be a list.
 *
 * `account_not_linked`: the email has an account whose address was never
 * confirmed (someone registered it without owning it), so Google can't open
 * it. An emailed code proves the address, and Google works from then on.
 */
export function signInErrorMessage(error: string | string[] | undefined) {
  if (error === undefined) return null;
  const codes = Array.isArray(error) ? error : [error];
  return codes.includes("account_not_linked")
    ? "Google can't open this account yet. Sign in once with an email code below, then Google will work too."
    : "Sign-in didn't finish. Please try again.";
}
