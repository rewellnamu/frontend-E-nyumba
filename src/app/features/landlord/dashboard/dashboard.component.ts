import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { PropertyService } from '../../../core/services/property.service';
import { LeaseService } from '../../../core/services/lease.service';
import { PaymentService } from '../../../core/services/payment.service';
import { AuthService } from '../../../core/services/auth.service';
import { Property, Lease, Payment } from '../../../core/models';

@Component({
  selector: 'app-landlord-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">Welcome back, {{ auth.user()?.firstName }} 👋</h1>
  <p class="text-slate-500 mt-1">Here's what's happening across your properties.</p>

  <div class="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="rounded-2xl bg-white border border-slate-100 p-5 shadow-sm">
      <p class="text-xs font-medium text-slate-400">Properties</p>
      <p class="mt-1 text-2xl font-bold text-slate-900">{{ properties.length }}</p>
    </div>
    <div class="rounded-2xl bg-white border border-slate-100 p-5 shadow-sm">
      <p class="text-xs font-medium text-slate-400">Total Units</p>
      <p class="mt-1 text-2xl font-bold text-slate-900">{{ totalUnits() }}</p>
    </div>
    <div class="rounded-2xl bg-white border border-slate-100 p-5 shadow-sm">
      <p class="text-xs font-medium text-slate-400">Active Leases</p>
      <p class="mt-1 text-2xl font-bold text-slate-900">{{ activeLeases() }}</p>
    </div>
    <div class="rounded-2xl bg-white border border-slate-100 p-5 shadow-sm">
      <p class="text-xs font-medium text-slate-400">Collected this month</p>
      <p class="mt-1 text-2xl font-bold text-emerald-700">KES {{ collectedThisMonth() | number }}</p>
    </div>
  </div>

  <div class="mt-10 flex items-center justify-between">
    <h2 class="text-lg font-semibold text-slate-900">Your Properties</h2>
    <a routerLink="/landlord/properties" class="text-sm font-semibold text-emerald-700 hover:underline">Manage all &rarr;</a>
  </div>

  @if (!properties.length) {
    <div class="mt-4 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
      <p class="text-slate-500">You haven't listed any properties yet.</p>
      <a routerLink="/landlord/properties" class="mt-3 inline-block rounded-lg bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 hover:bg-emerald-700">Add your first property</a>
    </div>
  } @else {
    <div class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      @for (p of properties.slice(0,6); track p.id) {
        <a [routerLink]="['/landlord/properties', p.id]" class="rounded-xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition">
          <p class="font-semibold text-slate-800 truncate">{{ p.title }}</p>
          <p class="text-sm text-slate-500">{{ p.town }}</p>
          <p class="text-xs text-slate-400 mt-2">{{ p._count?.units ?? p.units.length }} units</p>
        </a>
      }
    </div>
  }
  `,
})
export class LandlordDashboardComponent implements OnInit {
  properties: Property[] = [];
  leases: Lease[] = [];
  payments: Payment[] = [];

  constructor(
    public auth: AuthService,
    private propertyService: PropertyService,
    private leaseService: LeaseService,
    private paymentService: PaymentService,
  ) {}

  ngOnInit() {
    forkJoin({
      properties: this.propertyService.getMine(),
      leases: this.leaseService.getMineOrManaged(),
      payments: this.paymentService.getMineOrManaged(),
    }).subscribe(({ properties, leases, payments }) => {
      this.properties = properties;
      this.leases = leases;
      this.payments = payments;
    });
  }

  totalUnits() { return this.properties.reduce((sum, p) => sum + (p._count?.units ?? p.units.length), 0); }
  activeLeases() { return this.leases.filter((l) => l.status === 'ACTIVE').length; }
  collectedThisMonth() {
    const now = new Date();
    return this.payments
      .filter((p) => p.status === 'COMPLETED' && p.paidAt && new Date(p.paidAt).getMonth() === now.getMonth() && new Date(p.paidAt).getFullYear() === now.getFullYear())
      .reduce((sum, p) => sum + Number(p.amount), 0);
  }
}
