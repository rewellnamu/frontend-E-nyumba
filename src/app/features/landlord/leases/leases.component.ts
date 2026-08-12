import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LeaseService } from '../../../core/services/lease.service';
import { Lease } from '../../../core/models';

@Component({
  selector: 'app-landlord-leases',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">Leases</h1>
  <p class="text-slate-500 mt-1">All tenants across your properties.</p>

  @if (!loading && !leases.length) {
    <div class="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No leases yet. Assign a tenant from a unit's page to get started.</div>
  }

  <div class="mt-6 overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left">
        <tr>
          <th class="px-4 py-3 font-medium">Tenant</th>
          <th class="px-4 py-3 font-medium">Property / Unit</th>
          <th class="px-4 py-3 font-medium">Rent</th>
          <th class="px-4 py-3 font-medium">Status</th>
          <th class="px-4 py-3 font-medium">Actions</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        @for (l of leases; track l.id) {
          <tr>
            <td class="px-4 py-3">
              <p class="font-medium text-slate-800">{{ l.tenant?.firstName }} {{ l.tenant?.lastName }}</p>
              <p class="text-xs text-slate-400">{{ l.tenant?.phone }}</p>
            </td>
            <td class="px-4 py-3 text-slate-600">{{ l.unit?.property?.title }} — {{ l.unit?.unitNumber }}</td>
            <td class="px-4 py-3 text-slate-600">KES {{ +l.rentAmount | number }}</td>
            <td class="px-4 py-3">
              <span class="text-xs font-semibold px-2 py-0.5 rounded-full"
                [class.bg-emerald-50]="l.status==='ACTIVE'" [class.text-emerald-700]="l.status==='ACTIVE'"
                [class.bg-slate-100]="l.status!=='ACTIVE'" [class.text-slate-500]="l.status!=='ACTIVE'">
                {{ l.status }}
              </span>
            </td>
            <td class="px-4 py-3">
              @if (l.status === 'ACTIVE') {
                <button (click)="endLease(l)" class="text-xs font-semibold text-red-500 hover:underline">End lease</button>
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
