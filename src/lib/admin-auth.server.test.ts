import { test } from "node:test";
import assert from "node:assert/strict";
import { verifyAdminPassword } from "./admin-auth.server";

test("incorrect admin password remains rejected", () => {
  const original = process.env.ADMIN_PASSWORD;
  const second = process.env.ADMIN_PASSWORD_2;
  try {
    process.env.ADMIN_PASSWORD = "test-only-valid-admin-password";
    delete process.env.ADMIN_PASSWORD_2;
    assert.equal(verifyAdminPassword("invalid-check-70932"), false);
    assert.equal(verifyAdminPassword("test-only-valid-admin-password"), true);
  } finally {
    if (original === undefined) delete process.env.ADMIN_PASSWORD;
    else process.env.ADMIN_PASSWORD = original;
    if (second === undefined) delete process.env.ADMIN_PASSWORD_2;
    else process.env.ADMIN_PASSWORD_2 = second;
  }
});