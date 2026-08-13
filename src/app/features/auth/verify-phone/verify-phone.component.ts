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
  <div class="min-h-[calc(100vh-4.5rem)] flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-md text-center">
      <span class="stamp !rotate-0 !py-2 !px-3 h-14 w-14 !rounded-full text-tea-500 border-2 inline-flex text-lg">&#9993;</span>
      <h1 class="mt-5 font-display text-3xl text-ink-900">Verify your phone</h1>
      <p class="text-mabati-500 text-sm mt-2 max-w-xs mx-auto">
        We sent a 6-digit code by SMS to {{ auth.user()?.phone }}. Enter it below to activate your account.
      </p>

      <div class="mt-7 bg-white rounded-2xl shadow-sm border border-mabati-200 p-8 text-left">
        @if (error) {
          <div class="mb-5 rounded-lg bg-murram-50 text-murram-600 text-sm px-4 py-2.5 border border-murram-100">{{ error }}</div>
        }
        @if (info) {
          <div class="mb-5 rounded-lg bg-tea-50 text-tea-600 text-sm px-4 py-2.5 border border-tea-100">{{ info }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
          <div>
            <label class="text-sm font-medium text-ink-700">Verification code</label>
            <input formControlName="code" inputmode="numeric" maxlength="6" placeholder="123456"
              class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3 py-3 text-center font-mono text-lg tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          </div>
          <button type="submit" [disabled]="form.invalid || verifying"
            class="w-full rounded-full bg-ink-900 text-mist-50 font-semibold py-2.5 hover:bg-murram-600 transition-colors disabled:opacity-50">
            {{ verifying ? 'Verifying...' : 'Verify' }}
          </button>
        </form>

        <button (click)="resend()" [disabled]="cooldown > 0 || resending"
          class="mt-4 mx-auto block text-sm font-semibold text-murram-600 hover:underline disabled:text-mabati-400 disabled:no-underline">
          {{ cooldown > 0 ? 'Resend code in ' + cooldown + 's' : (resending ? 'Sending...' : 'Resend code') }}
        </button>
      </div>

      <button (click)="skip()" class="block mx-auto mt-6 text-xs text-mabati-400 hover:text-ink-700 transition-colors">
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
