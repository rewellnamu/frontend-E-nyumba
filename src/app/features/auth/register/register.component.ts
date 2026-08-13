import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
  <div class="min-h-[calc(100vh-4.5rem)] flex items-center justify-center px-4 py-16">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <span class="stamp !rotate-0 !py-1.5 !px-2.5 h-10 w-10 !rounded-full text-murram-500 border-2 inline-flex">E</span>
        <h1 class="mt-5 font-display text-3xl text-ink-900">Create your account</h1>
        <p class="text-mabati-500 text-sm mt-1.5">Join E-Nyumba as a landlord or tenant.</p>
      </div>

      <div class="bg-white rounded-2xl shadow-sm border border-mabati-200 p-8">
        <div class="grid grid-cols-2 gap-2">
          <button type="button" (click)="form.patchValue({role: 'TENANT'})"
            class="rounded-full border py-2.5 text-sm font-semibold transition-colors"
            [class.border-murram-500]="form.value.role === 'TENANT'" [class.text-murram-600]="form.value.role === 'TENANT'"
            [class.border-mabati-200]="form.value.role !== 'TENANT'" [class.text-mabati-400]="form.value.role !== 'TENANT'">
            I'm a Tenant
          </button>
          <button type="button" (click)="form.patchValue({role: 'LANDLORD'})"
            class="rounded-full border py-2.5 text-sm font-semibold transition-colors"
            [class.border-murram-500]="form.value.role === 'LANDLORD'" [class.text-murram-600]="form.value.role === 'LANDLORD'"
            [class.border-mabati-200]="form.value.role !== 'LANDLORD'" [class.text-mabati-400]="form.value.role !== 'LANDLORD'">
            I'm a Landlord
          </button>
        </div>

        @if (error) {
          <div class="mt-5 rounded-lg bg-murram-50 text-murram-600 text-sm px-4 py-2.5 border border-murram-100">{{ error }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="submit()" class="mt-5 space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-sm font-medium text-ink-700">First name</label>
              <input formControlName="firstName" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
            </div>
            <div>
              <label class="text-sm font-medium text-ink-700">Last name</label>
              <input formControlName="lastName" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
            </div>
          </div>
          <div>
            <label class="text-sm font-medium text-ink-700">Email</label>
            <input formControlName="email" type="email" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          </div>
          <div>
            <label class="text-sm font-medium text-ink-700">Phone</label>
            <input formControlName="phone" placeholder="0712345678" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          </div>
          <div>
            <label class="text-sm font-medium text-ink-700">Password</label>
            <input formControlName="password" type="password" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
            <p class="text-xs text-mabati-400 mt-1">At least 8 characters.</p>
          </div>
          <button type="submit" [disabled]="form.invalid || loading"
            class="w-full rounded-full bg-ink-900 text-mist-50 font-semibold py-2.5 hover:bg-murram-600 transition-colors disabled:opacity-50">
            {{ loading ? 'Creating account...' : 'Create account' }}
          </button>
        </form>
      </div>

      <p class="mt-6 text-center text-sm text-mabati-500">
        Already have an account? <a routerLink="/login" class="text-murram-600 font-semibold hover:underline">Log in</a>
      </p>
    </div>
  </div>
  `,
})
export class RegisterComponent {
  loading = false;
  error = '';
  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      role: ['TENANT' as 'TENANT' | 'LANDLORD', Validators.required],
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^(?:\+254|0)7\d{8}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.auth.register(this.form.getRawValue() as any).subscribe({
      next: () => this.router.navigate(['/verify-phone']),
      error: (err) => { this.error = err.error?.message ?? 'Could not create account.'; this.loading = false; },
    });
  }
}
