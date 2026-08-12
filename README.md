# E-Nyumba — Frontend

Angular 19 (standalone components, signals) + Tailwind CSS 4 frontend for the
E-Nyumba rental marketplace & property management platform.

## Structure
- `core/` — services, guards, interceptor, shared models (talks to the backend API)
- `layouts/` — public site shell, landlord dashboard shell, tenant portal shell
- `features/public` — home, listings marketplace, listing detail (no login required)
- `features/auth` — login, register (landlord or tenant)
- `features/landlord` — dashboard, properties, units, leases, payments
- `features/tenant` — my lease, pay rent (M-Pesa STK push / Paystack card), payment history

## Setup

```bash
npm install
```

Point the app at your backend by editing `src/environments/environment.ts`
(`apiUrl`, defaults to `http://localhost:3000/api/v1`).

```bash
npm start        # dev server on http://localhost:4200
npm run build    # production build to dist/frontend
```

## Notes
- Auth token is stored in `localStorage` and attached via `authInterceptor`.
- Role-based routing: `/landlord/**` requires LANDLORD/ADMIN, `/tenant/**` requires TENANT
  (see `core/guards/role.guard.ts`).
- Card payments redirect to Paystack's hosted checkout (`authorization_url`); M-Pesa
  payments trigger an STK push and the tenant completes it on their phone.
