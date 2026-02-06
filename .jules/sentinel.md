# Sentinel Journal 🛡️

## 2025-02-13 - Privilege Escalation in User Registration
**Vulnerability:** The public `/api/auth/register` endpoint allowed users to specify their own `role` and `permissions` in the request body, which were then used to create the user in the database. An attacker could register themselves as an `admin` by simply adding `"role": "admin"` to the JSON payload.

**Learning:** Reusing a general-purpose model validation schema (like `UserValidationSchema`) for public-facing input without stripping or overriding sensitive fields leads to privilege escalation. Even if the TypeScript interface doesn't include the fields, Zod or other validation libraries will pass them through if they are present in the schema.

**Prevention:** Always use restricted schemas (e.g., using Zod's `.omit()` or `.pick()`) for public-facing endpoints. Hardcode sensitive fields like `role` and `permissions` for public registrations instead of relying on user input.
