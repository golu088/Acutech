# TODO

- [ ] Update `src/app/SYM/sym_user_login/page.tsx` to clear Dexie billing items on page mount.
  - [x] Import `useBillingItems` hook.
  - [x] Create `const useBillingItem = useBillingItems();`.
  - [x] In mount `useEffect`, call `await useBillingItem?.clearBillingItems()` with try/catch.
  - [ ] Remove any unused/duplicate imports if present.

