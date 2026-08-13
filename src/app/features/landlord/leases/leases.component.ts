import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaseService } from '../../../core/services/lease.service';
import { Lease } from '../../../core/models';

@Component({
  selector: 'app-landlord-leases',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h1 class="font-display text-3xl text-ink-900">Leases</h1>
  <p class="text-mabati-500 mt-1.5">All tenants across your properties.</p>

  @if (!loading && !leases.length) {
    <div class="mt-8 rounded-2xl border border-dashed border-mabati-300 p-10 text-center text-mabati-500">No leases yet. Assign a tenant from a unit's page to get started.</div>
  }

  <div class="mt-6 overflow-x-auto rounded-2xl border border-mabati-200 bg-white shadow-sm">
    <table class="w-full text-sm">
      <thead class="bg-mabati-50 text-mabati-500 text-left font-mono text-xs uppercase tracking-wide">
        <tr>
          <th class="px-4 py-3 font-medium">Tenant</th>
          <th class="px-4 py-3 font-medium">Property / Unit</th>
          <th class="px-4 py-3 font-medium">Rent</th>
          <th class="px-4 py-3 font-medium">Status</th>
          <th class="px-4 py-3 font-medium">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-mabati-100">
        @for (l of leases; track l.id) {
          <tr>
            <td class="px-4 py-3">
              <p class="font-medium text-ink-900">{{ l.tenant?.firstName }} {{ l.tenant?.lastName }}</p>
              <p class="text-xs text-mabati-400">{{ l.tenant?.phone }}</p>
            </td>
            <td class="px-4 py-3 text-ink-500">{{ l.unit?.property?.title }} — {{ l.unit?.unitNumber }}</td>
            <td class="px-4 py-3 font-mono text-ink-700">KES {{ +l.rentAmount | number }}</td>
            <td class="px-4 py-3">
              <span class="stamp text-[10px]" [class.text-tea-600]="l.status==='ACTIVE'" [class.text-mabati-400]="l.status!=='ACTIVE'">
                {{ l.status }}
              </span>
            </td>
            <td class="px-4 py-3">
              @if (l.status === 'ACTIVE') {
                <button (click)="endLease(l)" class="text-xs font-semibold text-murram-500 hover:underline">End lease</button>
              }
            </td>
          </tr>
        }
      </tbody>
    </table>
  </div>
  `,
})
export class LandlordLeasesComponent implements OnInit {
  leases: Lease[] = [];
  loading = true;

  constructor(private leaseService: LeaseService) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.leaseService.getMineOrManaged().subscribe((res) => { this.leases = res; this.loading = false; });
  }

  endLease(l: Lease) {
    if (!confirm('End this lease and mark the unit vacant?')) return;
    this.leaseService.update(l.id, { status: 'ENDED' }).subscribe(() => this.load());
  }
}
