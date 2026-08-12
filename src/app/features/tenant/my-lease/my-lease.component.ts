import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LeaseService } from '../../../core/services/lease.service';
import { Lease } from '../../../core/models';

@Component({
  selector: 'app-my-lease',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">My Lease</h1>

  @if (!loading && !leases.length) {
    <div class="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center">
      <p class="text-slate-500">You don't have an active lease yet.</p>
      <a routerLink="/listings" class="mt-3 inline-block rounded-lg bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 hover:bg-emerald-700">Browse listings</a>
    </div>
  }

  <div class="mt-6 space-y-4">
    @for (l of leases; track l.id) {
      <div class="rounded-2xl border border-slate-100 shadow-sm p-6">
        <div class="flex items-center justify-between">
          <h2 class="font-semibold text-slate-900">{{ l.unit?.property?.title }} — Unit {{ l.unit?.unitNumber }}</h2>
          <span class="text-xs font-semibold px-2 py-0.5 rounded-full"
            [class.bg-emerald-50]="l.status==='ACTIVE'" [class.text-emerald-700]="l.status==='ACTIVE'"
            [class.bg-slate-100]="l.status!=='ACTIVE'" [class.text-slate-500]="l.status!=='ACTIVE'">
            {{ l.status }}
          </span>
        </div>
        <p class="text-sm text-slate-500 mt-1">{{ l.unit?.property?.address }}, {{ l.unit?.property?.town }}</p>

        <div class="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
          <div><p class="text-slate-400">Rent</p><p class="font-semibold text-slate-800">KES {{ +l.rentAmount | number }}/mo</p></div>
          <div><p class="text-slate-400">Due day</p><p class="font-semibold text-slate-800">{{ l.dueDayOfMonth }}{{ ordinal(l.dueDayOfMonth) }}</p></div>
          <div><p class="text-slate-400">Deposit</p><p class="font-semibold" [class.text-emerald-700]="l.depositPaid" [class.text-amber-600]="!l.depositPaid">{{ l.depositPaid ? 'Paid' : 'Pending' }}</p></div>
          <div><p class="text-slate-400">Start date</p><p class="font-semibold text-slate-800">{{ l.startDate | date:'mediumDate' }}</p></div>
        </div>

        <a routerLink="/tenant/pay" class="mt-5 inline-block rounded-lg bg-emerald-600 text-white text-sm font-semibold px-5 py-2.5 hover:bg-emerald-700 transition">Pay Rent</a>
      </div>
    }
  </div>
  `,
})
export class MyLeaseComponent implements OnInit {
  leases: Lease[] = [];
  loading = true;

  constructor(private leaseService: LeaseService) {}

  ngOnInit() {
    this.leaseService.getMineOrManaged().subscribe((res) => { this.leases = res; this.loading = false; });
  }

  ordinal(n: number) {
    if ([11, 12, 13].includes(n % 100)) return 'th';
    switch (n % 10) { case 1: return 'st'; case 2: return 'nd'; case 3: return 'rd'; default: return 'th'; }
  }
}
