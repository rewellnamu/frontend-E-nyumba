import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../../core/services/payment.service';
import { Payment } from '../../../core/models';

@Component({
  selector: 'app-payment-history',
  standalone: true,
  imports: [CommonModule],
  template: `
  <h1 class="font-display text-3xl text-ink-900">Payment History</h1>

  @if (!loading && !payments.length) {
    <div class="mt-6 rounded-2xl border border-dashed border-mabati-300 p-10 text-center text-mabati-500">No payments yet.</div>
  }

  <div class="mt-6 space-y-2.5">
    @for (p of payments; track p.id) {
      <div class="ticket-stub flex items-center justify-between rounded-xl border border-mabati-200 bg-white px-5 py-4">
        <div class="flex items-center gap-4">
          <span class="stamp text-[10px]" [class.text-tea-600]="p.status==='COMPLETED'" [class.text-gold-600]="p.status==='PENDING'" [class.text-murram-500]="p.status==='FAILED'">
            {{ p.status }}
          </span>
          <div>
            <p class="font-medium text-ink-900">{{ p.type }} &middot; {{ p.method }}</p>
            <p class="text-xs text-mabati-400 font-mono">{{ p.createdAt | date:'d MMM y, h:mm a' }}</p>
          </div>
        </div>
        <p class="font-mono font-semibold text-ink-900">KES {{ +p.amount | number }}</p>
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
