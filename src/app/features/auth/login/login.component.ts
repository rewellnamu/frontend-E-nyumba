import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
  <div class="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16 bg-slate-50">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
      <h1 class="text-2xl font-bold text-slate-900">Welcome back</h1>
      <p class="text-slate-500 text-sm mt-1">Log in to manage your account.</p>

      @if (error) {
        <div class="mt-4 rounded-lg bg-red-50 text-red-700 text-sm px-4 py-2.5">{{ error }}</div>
      }

      <form [formGroup]="form" (ngSubmit)="submit()" class="mt-6 space-y-4">
        <div>
          <label class="text-sm font-medium text-slate-700">Email</label>
          <input formControlName="email" type="email" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <div>
          <label class="text-sm font-medium text-slate-700">Password</label>
          <input formControlName="password" type="password" class="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
        </div>
        <button type="submit" [disabled]="form.invalid || loading"
          class="w-full rounded-lg bg-emerald-600 text-white font-semibold py-2.5 hover:bg-emerald-700 transition disabled:opacity-50">
          {{ loading ? 'Signing in...' : 'Sign in' }}
        </button>
      </form>

      <p class="mt-6 text-center text-sm text-slate-500">
        Don't have an account? <a routerLink="/register" class="text-emerald-700 font-semibold hover:underline">Sign up</a>
      </p>
    </div>
  </div>
  `,
})
export class LoginComponent {
  loading = false;
  error = '';
  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    const { email, password } = this.form.getRawValue();
    this.auth.login(email!, password!).subscribe({
      next: () => this.router.navigate([this.auth.homeRouteForRole()]),
      error: (err) => { this.error = err.error?.message ?? 'Invalid email or password.'; this.loading = false; },
    });
  }
}
