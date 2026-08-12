import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/public-layout.component').then((m) => m.PublicLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/public/home/home.component').then((m) => m.HomeComponent) },
      { path: 'listings', loadComponent: () => import('./features/public/listings/listings.component').then((m) => m.ListingsComponent) },
      { path: 'listings/:id', loadComponent: () => import('./features/public/listing-detail/listing-detail.component').then((m) => m.ListingDetailComponent) },
      { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then((m) => m.RegisterComponent) },
      { path: 'verify-phone', canActivate: [authGuard], loadComponent: () => import('./features/auth/verify-phone/verify-phone.component').then((m) => m.VerifyPhoneComponent) },
    ],
  },
  {
    path: 'landlord',
    canActivate: [authGuard, roleGuard(['LANDLORD', 'ADMIN'])],
    loadComponent: () => import('./layouts/landlord-layout.component').then((m) => m.LandlordLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/landlord/dashboard/dashboard.component').then((m) => m.LandlordDashboardComponent) },
      { path: 'properties', loadComponent: () => import('./features/landlord/properties/properties.component').then((m) => m.LandlordPropertiesComponent) },
      { path: 'properties/:id', loadComponent: () => import('./features/landlord/property-detail/property-detail.component').then((m) => m.PropertyDetailComponent) },
      { path: 'leases', loadComponent: () => import('./features/landlord/leases/leases.component').then((m) => m.LandlordLeasesComponent) },
      { path: 'payments', loadComponent: () => import('./features/landlord/payments/payments.component').then((m) => m.LandlordPaymentsComponent) },
    ],
  },
  {
    path: 'tenant',
    canActivate: [authGuard, roleGuard(['TENANT'])],
    loadComponent: () => import('./layouts/tenant-layout.component').then((m) => m.TenantLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/tenant/my-lease/my-lease.component').then((m) => m.MyLeaseComponent) },
      { path: 'pay', loadComponent: () => import('./features/tenant/pay-rent/pay-rent.component').then((m) => m.PayRentComponent) },
      { path: 'payments', loadComponent: () => import('./features/tenant/payment-history/payment-history.component').then((m) => m.PaymentHistoryComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
