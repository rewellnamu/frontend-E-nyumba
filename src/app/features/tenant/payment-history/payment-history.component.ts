import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment } from '../../../core/models';

@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">Payment History</h1>

  @if (!loading && !payments.length) {
    <div class="mt-6 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-500">No payments yet.</div>
  }

  <div class="mt-6 space-y-3">
    @for (p of payments; track p.id) {
      <div class="flex items-center justify-between rounded-xl border border-slate-100 shadow-sm px-5 py-4">
        <div>
          <p class="font-medium text-slate-800">KES {{ +p.amount | number }} &middot; {{ p.type }}</p>
          <p class="text-xs text-slate-400">{{ p.method }} &middot; {{ p.createdAt | date:'medium' }}</p>
        </div>
        <span class="text-xs font-semibold px-2 py-0.5 rounded-full"
          [class.bg-emerald-50]="p.status==='COMPLETED'" [class.text-emerald-700]="p.status==='COMPLETED'"
          [class.bg-amber-50]="p.status==='PENDING'" [class.text-amber-700]="p.status==='PENDING'"
          [class.bg-red-50]="p.status==='FAILED'" [class.text-red-700]="p.status==='FAILED'">
          {{ p.status }}
        </span>
      </div>
    }
  </div>
  `,
})
export class PaymentHistoryComponent implements OnInit {
  payments: Payment[] = [];
  loading = true;

  constructor(private paymentService: PaymentService) {}

  ngOnInit() {
    this.paymentService.getMineOrManaged().subscribe((res) => { this.payments = res; this.loading = false; });
  }
}
