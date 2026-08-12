import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
  <!-- Hero -->
  <section class="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-600">
    <div class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]"></div>
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 text-center">
      <span class="inline-block rounded-full bg-white/15 text-white text-xs font-semibold tracking-wide px-4 py-1.5 mb-6">
        Serving Embu &amp; the Mt. Kenya region
      </span>
      <h1 class="text-4xl sm:text-6xl font-extrabold text-white tracking-tight">
        Find your next home,<br class="hidden sm:block" /> the easy way.
      </h1>
      <p class="mt-6 text-lg text-emerald-50 max-w-2xl mx-auto">
        Browse verified rental listings, chat with landlords, sign leases, and pay rent — all from one place. No brokers, no hassle.
      </p>

      <form (ngSubmit)="search()" class="mt-10 mx-auto max-w-2xl bg-white rounded-2xl shadow-xl p-2 flex flex-col sm:flex-row gap-2">
        <input
          [(ngModel)]="query" name="query"
          placeholder="Search by town, e.g. Embu, Runyenjes, Kangaru..."
          class="flex-1 rounded-xl px-4 py-3 text-slate-800 focus:outline-none" />
        <button type="submit" class="rounded-xl bg-emerald-600 text-white font-semibold px-6 py-3 hover:bg-emerald-700 transition">
          Search Listings
        </button>
      </form>

      <div class="mt-8 flex flex-wrap justify-center gap-2 text-sm">
        @for (t of towns; track t) {
          <a [routerLink]="['/listings']" [queryParams]="{town: t}" class="rounded-full bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 transition">{{ t }}</a>
        }
      </div>
    </div>
  </section>

  <!-- Value props -->
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
    <div class="grid sm:grid-cols-3 gap-8">
      @for (f of features; track f.title) {
        <div class="rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md transition">
          <div class="h-11 w-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-xl">{{ f.icon }}</div>
          <h3 class="mt-4 font-semibold text-slate-900">{{ f.title }}</h3>
          <p class="mt-2 text-sm text-slate-500">{{ f.desc }}</p>
        </div>
      }
    </div>
  </section>

  <!-- CTA for landlords -->
  <section class="bg-slate-900">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div>
        <h2 class="text-2xl sm:text-3xl font-bold text-white">Own a rental property?</h2>
        <p class="mt-2 text-slate-300 max-w-xl">List your units for free, manage tenants and leases, and collect rent via M-Pesa or card — all in one dashboard.</p>
      </div>
      <a routerLink="/register" class="whitespace-nowrap rounded-xl bg-emerald-500 text-white font-semibold px-6 py-3 hover:bg-emerald-400 transition">
        List Your Property
      </a>
    </div>
  </section>
  `,
})
export class HomeComponent {
  query = '';
  towns = ['Embu', 'Runyenjes', 'Kangaru', 'Manyatta', 'Kianjokoma'];
  features = [
    { icon: '🏠', title: 'Verified listings', desc: 'Every property is tied to a real landlord account — no scams, no guesswork.' },
    { icon: '📄', title: 'Digital leases', desc: 'Sign in and track your lease terms, due dates, and deposit status online.' },
    { icon: '💳', title: 'Pay rent instantly', desc: 'Pay via M-Pesa STK push or card, and keep a full payment history.' },
  ];

  constructor(private router: Router) {}

  search() {
    this.router.navigate(['/listings'], { queryParams: this.query ? { search: this.query } : {} });
  }
}
