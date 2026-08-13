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
  <h1 class="font-display text-3xl text-ink-900">My Lease</h1>

  @if (!loading && !leases.length) {
    <div class="mt-6 rounded-2xl border border-dashed border-mabati-300 p-10 text-center">
      <p class="text-mabati-500">You don't have an active lease yet.</p>
      <a routerLink="/listings" class="mt-4 inline-block rounded-full bg-ink-900 text-mist-50 text-sm font-semibold px-5 py-2.5 hover:bg-murram-600 transition-colors">Browse listings</a>
    </div>
  }

  <div class="mt-6 space-y-4">
    @for (l of leases; track l.id) {
      <div class="rounded-2xl border border-mabati-200 bg-white shadow-sm p-6">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-lg text-ink-900">{{ l.unit?.property?.title }} — Unit {{ l.unit?.unitNumber }}</h2>
          <span class="stamp text-[10px]" [class.text-tea-600]="l.status==='ACTIVE'" [class.text-mabati-400]="l.status!=='ACTIVE'">
            {{ l.status }}
          </span>
        </div>
        <p class="text-sm text-mabati-500 mt-1">{{ l.unit?.property?.address }}, {{ l.unit?.property?.town }}</p>

        <div class="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-5 text-sm border-t border-dashed border-mabati-200 pt-5">
          <div><p class="text-mabati-400 font-mono text-xs uppercase">Rent</p><p class="font-semibold text-ink-900 mt-1">KES {{ +l.rentAmount | number }}/mo</p></div>
          <div><p class="text-mabati-400 font-mono text-xs uppercase">Due day</p><p class="font-semibold text-ink-900 mt-1">{{ l.dueDayOfMonth }}{{ ordinal(l.dueDayOfMonth) }}</p></div>
          <div><p class="text-mabati-400 font-mono text-xs uppercase">Deposit</p><p class="font-semibold mt-1" [class.text-tea-600]="l.depositPaid" [class.text-gold-600]="!l.depositPaid">{{ l.depositPaid ? 'Paid' : 'Pending' }}</p></div>
          <div><p class="text-mabati-400 font-mono text-xs uppercase">Start date</p><p class="font-semibold text-ink-900 mt-1">{{ l.startDate | date:'mediumDate' }}</p></div>
        </div>

        <a routerLink="/tenant/pay" class="mt-6 inline-block rounded-full bg-ink-900 text-mist-50 text-sm font-semibold px-5 py-2.5 hover:bg-murram-600 transition-colors">Pay Rent</a>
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
