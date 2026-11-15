# Storefront design system

The customer website uses the same `ak-` class names as the admin app. Brand colors still come from `src/styles/portal-tokens.scss`. Angular Material stays the storefront component library.

- Tokens: `src/styles/ak-tokens.scss`
- Classes: `src/styles/ak-framework.scss`
- Components: `src/app/shared/design-system/` (`ak-btn`, `ak-icon`, `ak-alert`, `ak-page-header`)

Icons use Material ligatures. Semantic names (`edit`, `delete`, `add`, and the rest) are mapped in `ak-icons.ts`.

`data-theme="light"` is set on `index.html` and matches the current store. Dark tokens exist for `data-theme="dark"` and are not turned on.

The full component catalogue, form examples, and migration rules are in `cursor-admin-ui/docs/design-system/`. Existing storefront pages were not restyled.
