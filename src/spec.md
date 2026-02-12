# Specification

## Summary
**Goal:** Make the existing Admin navigation option reliably appear for authenticated admin users (including after admin role assignment), without requiring a hard refresh.

**Planned changes:**
- Ensure the header/top navigation conditionally renders an **Admin** link (desktop), an **Admin** item in the mobile menu, and an **Admin Dashboard** item in the user dropdown when the current user is an admin.
- Review and fix the React Query admin-status query key(s) and the invalidation/refetch logic used after Admin → Manage Admin Access role assignment so the UI reflects updated admin status.
- Ensure the admin status is refreshed through normal reload/sign-in/navigation flows and does not require manual cache clearing or hard refresh to surface the Admin navigation option.

**User-visible outcome:** Admin users see the Admin navigation options in the header (desktop/mobile) and user dropdown, and those options appear correctly after admin access is assigned and the user goes through a normal reload/sign-in flow.
