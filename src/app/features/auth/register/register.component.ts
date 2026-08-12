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
  <div class="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16 bg-slate-50">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h1 class="text-2xl font-bold text-slate-900">Create your account</h1>
      <p class="text-slate-500 text-sm mt-1">Join E-Nyumba as a landlord or tenant.</p>

      <div class="mt-5 grid grid-cols-2 gap-2">
        <button type="button" (click)="form.patchValue({role: 'TENANT'})"
          class="rounded-lg border py-2.5 text-sm font-semibold transition"
          [class.border-emerald-600]="form.value.role === 'TENANT'" [class.text-emerald-700]="form.value.role === 'TENANT'"
          [class.border-slate-200]="form.value.role !== 'TENANT'" [class.text-slate-500]="form.value.role !== 'TENANT'">
          I'm a Tenant
        </button>
        <button type="button" (click)="form.patchValue({role: 'LANDLORD'})"
          class="rounded-lg border py-2.5 text-sm font-semibold transition"
          [class.border-emerald-600]="form.value.role === 'LANDLORD'" [class.text-emerald-700]="form.value.role === 'LANDLORD'"
          [class.border-slate-200]="form.value.role !== 'LANDLORD'" [class.text-slate-500]="form.value.role !== 'LANDLORD'">
          I'm a Landlord
        </button>
      </div>

      @if (error) {
        <div class="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-2.5">{{ error }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="submit()" class="mt-5 space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="text-sm font-medium text-slate-700">First name</label>
            <input formControlName="firstName" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-700">Last name</label>
            <input formControlName="lastName" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>
        </div>
        <div>
          <label class="text-sm font-medium text-slate-700">Email</label>
          <input formControlName="email" type="email" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label class="text-sm font-medium text-slate-700">Phone</label>
          <input formControlName="phone" placeholder="0712345678" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label class="text-sm font-medium text-slate-700">Password</label>
          <input formControlName="password" type="password" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <p class="text-xs text-slate-400 mt-1">At least 8 characters.</p>
        </div>
        <button type="submit" [disabled]="form.invalid || loading"
          class="w-full rounded-lg bg-emerald-600 text-white font-semibold py-2.5 hover:bg-emerald-700 transition disabled:opacity-50">
          {{ loading ? 'Creating account...' : 'Create account' }}
        </button>
      </form>

      <p class="mt-6 text-center text-sm text-slate-500">
        Already have an account? <a routerLink="/login" class="text-emerald-700 font-semibold hover:underline">Log in</a>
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
