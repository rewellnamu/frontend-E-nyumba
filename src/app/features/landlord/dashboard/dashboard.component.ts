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
  <h1 class="font-display text-3xl text-ink-900">Welcome back, {{ auth.user()?.firstName }}</h1>
  <p class="text-mabati-500 mt-1.5">Here's what's happening across your properties.</p>

  <div class="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
    <div class="rounded-2xl bg-white border border-mabati-200 p-5">
      <p class="font-mono text-xs text-mabati-400 uppercase tracking-wide">Properties</p>
      <p class="mt-1.5 font-display text-3xl text-ink-900">{{ properties.length }}</p>
    </div>
    <div class="rounded-2xl bg-white border border-mabati-200 p-5">
      <p class="font-mono text-xs text-mabati-400 uppercase tracking-wide">Total Units</p>
      <p class="mt-1.5 font-display text-3xl text-ink-900">{{ totalUnits() }}</p>
    </div>
    <div class="rounded-2xl bg-white border border-mabati-200 p-5">
      <p class="font-mono text-xs text-mabati-400 uppercase tracking-wide">Active Leases</p>
      <p class="mt-1.5 font-display text-3xl text-ink-900">{{ activeLeases() }}</p>
    </div>
    <div class="rounded-2xl bg-tea-500 p-5">
      <p class="font-mono text-xs text-tea-100 uppercase tracking-wide">Collected this month</p>
      <p class="mt-1.5 font-display text-3xl text-mist-50">KES {{ collectedThisMonth() | number }}</p>
    </div>
  </div>

  <div class="mt-11 flex items-center justify-between">
    <h2 class="font-display text-xl text-ink-900">Your Properties</h2>
    <a routerLink="/landlord/properties" class="text-sm font-semibold text-murram-600 hover:underline">Manage all &rarr;</a>
  </div>

  @if (!properties.length) {
    <div class="mt-4 rounded-2xl border border-dashed border-mabati-300 p-10 text-center">
      <p class="text-mabati-500">You haven't listed any properties yet.</p>
      <a routerLink="/landlord/properties" class="mt-4 inline-block rounded-full bg-ink-900 text-mist-50 text-sm font-semibold px-5 py-2.5 hover:bg-murram-600 transition-colors">Add your first property</a>
    </div>
  } @else {
    <div class="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      @for (p of properties.slice(0,6); track p.id) {
        <a [routerLink]="['/landlord/properties', p.id]" class="rounded-xl border border-mabati-200 bg-white p-4 hover:border-murram-300 hover:shadow-sm transition-all">
          <p class="font-display text-ink-900 truncate">{{ p.title }}</p>
          <p class="text-sm text-mabati-500">{{ p.town }}</p>
          <p class="font-mono text-xs text-mabati-400 mt-2.5">{{ p._count?.units ?? p.units.length }} units</p>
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
