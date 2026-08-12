import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeaseService } from '../../../core/services/lease.service';
import { PaymentService } from '../../../core/services/payment.service';
import { AuthService } from '../../../core/services/auth.service';
import { Lease } from '../../../core/models';

@Component({
  selector: 'app-pay-rent',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <h1 class="text-2xl font-bold text-slate-900">Pay Rent</h1>

  @if (activeLease) {
    <div class="mt-6 max-w-lg bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <p class="text-sm text-slate-500">{{ activeLease.unit?.property?.title }} — Unit {{ activeLease.unit?.unitNumber }}</p>
      <p class="mt-1 text-2xl font-bold text-emerald-700">KES {{ +activeLease.rentAmount | number }}</p>

      <!-- Method toggle -->
      <div class="mt-6 grid grid-cols-2 gap-2">
        <button type="button" (click)="method = 'MPESA'" class="rounded-lg border py-2.5 text-sm font-semibold transition"
          [class.border-emerald-600]="method==='MPESA'" [class.text-emerald-700]="method==='MPESA'" [class.border-slate-200]="method!=='MPESA'" [class.text-slate-500]="method!=='MPESA'">
          📱 M-Pesa
        </button>
        <button type="button" (click)="method = 'CARD'" class="rounded-lg border py-2.5 text-sm font-semibold transition"
          [class.border-emerald-600]="method==='CARD'" [class.text-emerald-700]="method==='CARD'" [class.border-slate-200]="method!=='CARD'" [class.text-slate-500]="method!=='CARD'">
          💳 Card
        </button>
      </div>

      @if (success) {
        <div class="mt-5 rounded-lg bg-emerald-50 text-emerald-700 text-sm px-4 py-3">{{ success }}</div>
      }
      @if (error) {
        <div class="mt-5 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-3">{{ error }}</div>
      }

      @if (method === 'MPESA') {
        <form [formGroup]="mpesaForm" (ngSubmit)="payMpesa()" class="mt-5 space-y-3">
          <div>
            <label class="text-sm font-medium text-slate-700">Amount (KES)</label>
            <input type="number" formControlName="amount" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-700">M-Pesa Phone Number</label>
            <input formControlName="phoneNumber" placeholder="0712345678" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
          </div>
          <button type="submit" [disabled]="mpesaForm.invalid || paying" class="w-full rounded-lg bg-emerald-600 text-white font-semibold py-2.5 hover:bg-emerald-700 disabled:opacity-50">
            {{ paying ? 'Sending STK push...' : 'Pay with M-Pesa' }}
          </button>
        </form>
      } @else {
        <form [formGroup]="cardForm" (ngSubmit)="payCard()" class="mt-5 space-y-3">
          <div>
            <label class="text-sm font-medium text-slate-700">Amount (KES)</label>
            <input type="number" formControlName="amount" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-700">Email for receipt</label>
            <input formControlName="email" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm" />
          </div>
          <button type="submit" [disabled]="cardForm.invalid || paying" class="w-full rounded-lg bg-emerald-600 text-white font-semibold py-2.5 hover:bg-emerald-700 disabled:opacity-50">
            {{ paying ? 'Redirecting...' : 'Pay with Card' }}
          </button>
        </form>
      }
    </div>
  } @else if (!loading) {
    <p class="mt-6 text-slate-500">You need an active lease before you can pay rent.</p>
  }
  `,
})
export class PayRentComponent implements OnInit {
  activeLease: Lease | null = null;
  loading = true;
  method: 'MPESA' | 'CARD' = 'MPESA';
  paying = false;
  success = '';
  error = '';

  mpesaForm: ReturnType<FormBuilder['group']>;
  cardForm: ReturnType<FormBuilder['group']>;

  constructor(
    private fb: FormBuilder,
    private leaseService: LeaseService,
    private paymentService: PaymentService,
    private auth: AuthService,
  ) {
    this.mpesaForm = this.fb.group({
      amount: [0, [Validators.required, Validators.min(1)]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^(?:\+254|0)7\d{8}$/)]],
    });

    this.cardForm = this.fb.group({
      amount: [0, [Validators.required, Validators.min(1)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  ngOnInit() {
    this.leaseService.getMineOrManaged().subscribe((leases) => {
      this.activeLease = leases.find((l) => l.status === 'ACTIVE') ?? null;
      if (this.activeLease) {
        const rent = Number(this.activeLease.rentAmount);
        this.mpesaForm.patchValue({ amount: rent, phoneNumber: this.auth.user()?.phone ?? '' });
        this.cardForm.patchValue({ amount: rent, email: this.auth.user()?.email ?? '' });
      }
      this.loading = false;
    });
  }

  payMpesa() {
    if (this.mpesaForm.invalid || !this.activeLease) return;
    this.paying = true; this.error = ''; this.success = '';
    this.paymentService.initiateMpesa({
      leaseId: this.activeLease.id,
      amount: this.mpesaForm.value.amount!,
      phoneNumber: this.mpesaForm.value.phoneNumber!,
      type: 'RENT',
    }).subscribe({
      next: () => { this.paying = false; this.success = 'Check your phone and enter your M-Pesa PIN to complete the payment.'; },
      error: (err) => { this.paying = false; this.error = err.error?.message ?? 'Could not initiate M-Pesa payment.'; },
    });
  }

  payCard() {
    if (this.cardForm.invalid || !this.activeLease) return;
    this.paying = true; this.error = ''; this.success = '';
    this.paymentService.initiatePaystack({
      leaseId: this.activeLease.id,
      amount: this.cardForm.value.amount!,
      email: this.cardForm.value.email!,
      type: 'RENT',
    }).subscribe({
      next: (res) => { window.location.href = res.authorizationUrl; },
      error: (err) => { this.paying = false; this.error = err.error?.message ?? 'Could not initiate card payment.'; },
    });
  }
}
