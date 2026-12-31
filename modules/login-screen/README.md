# Module: `login-screen`

Self-contained startup & login screen for **Nita Literary Club (NLC)**.

## Files
- `login-screen.css` — All scoped `.ls-*` styles (4K Hogwarts castle scene, mist, sparkles, liquid-glass login card, hanging brass lantern, `1.5s` Deluminator light orb, responsive phone & laptop layouts).
- `login-screen.js` — Exports `window.LoginScreen.mount(container, options)` and `window.LoginScreen.unmount()`.

## Usage
```js
window.LoginScreen.mount(document.getElementById('app'), {
  onSubmit({ username, password }) {
    // Wire Firebase Auth here later
  },
  onForgotPassword(username) {
    // Wire password reset here later
  }
});
```

## Team Guidelines
- Keep every CSS class in this module prefixed with `.ls-` so styles never collide with other modules (`house-cup`, `events`, `debsoc`, `profile`, etc.).
- Shared colors, fonts, house metadata, and toast helper live in `shared/base.css` and `shared/config.js`.
- All artwork stays in the root `assets/` folder (`castle-night-4k.webp`, `lantern.webp`).
