import assert from "node:assert/strict";
import test from "node:test";

import { signInErrorMessage } from "../lib/auth/sign-in-error.ts";

const TRY_AGAIN = "Sign-in didn't finish. Please try again.";

test("no error shows no message", () => {
  assert.equal(signInErrorMessage(undefined), null);
});

test("one error, or ours with Neon Auth's added to it, asks to try again", () => {
  assert.equal(signInErrorMessage("INVALID_TOKEN"), TRY_AGAIN);
  assert.equal(signInErrorMessage(["GOOGLE", "access_denied"]), TRY_AGAIN);
});

test("an unconfirmed account points to the email code", () => {
  const message = signInErrorMessage(["GOOGLE", "account_not_linked"]);
  assert.match(message ?? "", /email code/);
});
