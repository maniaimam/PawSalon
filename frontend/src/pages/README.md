# Pages

One folder per flow. A flow is a group of pages that the same roles can open.

| Folder        | URL prefix                       | Who (see `ACCESS` in `src/auth/roles.js`) |
|---------------|----------------------------------|-------------------------------------------|
| `dashboard/`  | `/dashboard`                     | everyone signed in                        |
| `guest/`      | `/book`, `/pets`, `/appointments`| guest (customers)                         |
| `front-desk/` | `/front-desk/...`                | receptionist, manager                     |
| `schedule/`   | `/schedule`                      | receptionist, staff, manager              |
| `manage/`     | `/manage/...`                    | manager                                   |

## Adding a page

1. **Create the file** in the flow's folder, e.g. `manage/Reports.jsx`. Start from any
   existing page: a default-exported component that begins with `<PageHeader>`.
2. **Add the route** in `src/App.jsx` inside that flow's `RequireRole` block:
   ```jsx
   <Route path="reports" element={<Reports />} />   // becomes /manage/reports
   ```
   Routes inside it get the shared header and the role check for free.
3. **Add a nav link** (optional) in the `NAV` list in `src/layout/AppLayout.jsx`,
   or link to it from the flow's index page (see `manage/ManageHome.jsx`).

## Adding a flow

1. Add an entry to `ACCESS` in `src/auth/roles.js` listing the roles that can open it.
2. Make a folder here and a `RequireRole roles={ACCESS.yourFlow}` block in `App.jsx`.

## Testing

Run `npm run dev` with `VITE_AUTH_MOCK=true` in `frontend/.env.local`, then use the
"Dev mock login" buttons on the login page to switch roles. Opening a page your
role can't use sends you to `/forbidden`.

Hiding a page here is only for the UI. The backend must check roles on every
endpoint too.
