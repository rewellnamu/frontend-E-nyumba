import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-verify-phone',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
  <div class="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16 bg-slate-50">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-8 text-center">
      <div class="mx-auto h-12 w-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl">📱</div>
      <h1 class="mt-4 text-2xl font-bold text-slate-900">Verify your phone</h1>
      <p class="text-slate-500 text-sm mt-1">
        We sent a 6-digit code by SMS to {{ auth.user()?.phone }}. Enter it below to activate your account.
      </p>

      @if (error) {
        <div class="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-2.5 text-left">{{ error }}</div>
      }
      @if (info) {
        <div class="mt-4 rounded-lg bg-emerald-50 text-emerald-700 text-sm px-4 py-2.5 text-left">{{ info }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="submit()" class="mt-6 space-y-4 text-left">
        <div>
          <label class="text-sm font-medium text-slate-700">Verification code</label>
          <input formControlName="code" inputmode="numeric" maxlength="6" placeholder="123456"
            class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-center text-lg tracking-[0.5em] font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <button type="submit" [disabled]="form.invalid || verifying"
          class="w-full rounded-lg bg-emerald-600 text-white font-semibold py-2.5 hover:bg-emerald-700 transition disabled:opacity-50">
          {{ verifying ? 'Verifying...' : 'Verify' }}
        </button>
      </form>

      <button (click)="resend()" [disabled]="cooldown > 0 || resending"
        class="mt-4 text-sm font-semibold text-emerald-700 hover:underline disabled:text-slate-400 disabled:no-underline">
        {{ cooldown > 0 ? 'Resend code in ' + cooldown + 's' : (resending ? 'Sending...' : 'Resend code') }}
      </button>

      <button (click)="skip()" class="block mx-auto mt-6 text-xs text-slate-400 hover:text-slate-600">
        I'll do this later
      </button>
    </div>
  </div>
  `,
})
export class VerifyPhoneComponent implements OnInit, OnDestroy {
  verifying = false;
  resending = false;
  error = '';
  info = '';
  cooldown = 60;
  private timer?: ReturnType<typeof setInterval>;

  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, public auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
    });
  }

  ngOnInit() {
    this.startCooldown();
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }

  private startCooldown() {
    this.cooldown = 60;
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => {
      this.cooldown -= 1;
      if (this.cooldown <= 0 && this.timer) clearInterval(this.timer);
    }, 1000);
  }

  submit() {
    if (this.form.invalid) return;
    this.verifying = true;
    this.error = '';
    this.auth.verifyOtp(this.form.value.code!).subscribe({
      next: () => this.router.navigate([this.auth.homeRouteForRole()]),
      error: (err) => { this.error = err.error?.message ?? 'Could not verify code.'; this.verifying = false; },
    });
  }

  resend() {
    if (this.cooldown > 0) return;
    this.resending = true;
    this.error = ''; this.info = '';
    this.auth.resendOtp().subscribe({
      next: (res) => { this.resending = false; this.info = `A new code was sent to ${res.sentTo}.`; this.startCooldown(); },
      error: (err) => { this.resending = false; this.error = err.error?.message ?? 'Could not resend code.'; },
    });
  }

  skip() {
    this.router.navigate([this.auth.homeRouteForRole()]);
  }
}
