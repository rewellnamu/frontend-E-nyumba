import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment } from '../../../core/models';

@Component({
  selector: 'app-landlord-payments',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">Payments</h1>
  <p class="text-slate-500 mt-1">Rent collected across all your properties.</p>

  @if (!loading && !payments.length) {
    <div class="mt-8 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No payments recorded yet.</div>
  }

  <div class="mt-6 overflow-x-auto rounded-2xl border border-slate-100 shadow-sm">
    <table class="w-full text-sm">
      <thead class="bg-slate-50 text-slate-500 text-left">
        <tr>
          <th class="px-4 py-3 font-medium">Tenant</th>
          <th class="px-4 py-3 font-medium">Property</th>
          <th class="px-4 py-3 font-medium">Amount</th>
          <th class="px-4 py-3 font-medium">Method</th>
          <th class="px-4 py-3 font-medium">Status</th>
          <th class="px-4 py-3 font-medium">Date</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        @for (p of payments; track p.id) {
          <tr>
            <td class="px-4 py-3 text-slate-800">{{ p.tenant?.firstName }} {{ p.tenant?.lastName }}</td>
            <td class="px-4 py-3 text-slate-600">{{ p.lease?.unit?.property?.title ?? '—' }}</td>
            <td class="px-4 py-3 font-medium text-slate-800">KES {{ +p.amount | number }}</td>
            <td class="px-4 py-3 text-slate-600">{{ p.method }}</td>
            <td class="px-4 py-3">
              <span class="text-xs font-semibold px-2 py-0.5 rounded-full"
                [class.bg-emerald-50]="p.status==='COMPLETED'" [class.text-emerald-700]="p.status==='COMPLETED'"
                [class.bg-amber-50]="p.status==='PENDING'" [class.text-amber-700]="p.status==='PENDING'"
                [class.bg-red-50]="p.status==='FAILED'" [class.text-red-700]="p.status==='FAILED'">
                {{ p.status }}
              </span>
            </td>
            <td class="px-4 py-3 text-slate-500">{{ p.paidAt ? (p.paidAt | date:'mediumDate') : '—' }}</td>
          </tr>
        }
      </tbody>
    </table>
  </div>
  `,
})
export class LandlordPaymentsComponent implements OnInit {
  payments: Payment[] = [];
  loading = true;

  constructor(private paymentService: PaymentService) {}

  ngOnInit() {
    this.paymentService.getMineOrManaged().subscribe((res) => { this.payments = res; this.loading = false; });
  }
}
