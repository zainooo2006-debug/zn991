# Architecture rules

- Admin login returns a discriminated result for invalid credentials; expected rejection must remain an inline form state, never a runtime exception.