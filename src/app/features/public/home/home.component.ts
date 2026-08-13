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
  <section class="relative overflow-hidden">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-16 items-center">
      <div class="fade-up">
        <div class="flex items-center gap-3 text-ink-500">
          <span class="font-mono text-xs tracking-[0.2em] uppercase">Embu &middot; Mt. Kenya Region</span>
          <span class="h-px flex-1 max-w-16 bg-mabati-300"></span>
        </div>

        <h1 class="mt-6 font-display text-5xl sm:text-6xl leading-[1.05] text-ink-900">
          A place to<br /><em class="not-italic text-murram-500">call yours.</em>
        </h1>

        <p class="mt-6 text-lg text-ink-500 max-w-md leading-relaxed">
          Browse verified rentals, sign your lease, and pay rent from your phone — no brokers, no back-and-forth, no lost receipts.
        </p>

        <form (ngSubmit)="search()" class="mt-9 flex flex-col sm:flex-row gap-2.5 max-w-lg">
          <input
            [(ngModel)]="query" name="query"
            placeholder="Search by town — Embu, Runyenjes, Kangaru..."
            class="flex-1 rounded-full border border-mabati-300 bg-white px-5 py-3.5 text-ink-900 placeholder:text-mabati-400 focus:outline-none focus:ring-2 focus:ring-murram-400 focus:border-transparent" />
          <button type="submit" class="rounded-full bg-ink-900 text-mist-50 font-semibold px-7 py-3.5 hover:bg-murram-600 transition-colors">
            Search
          </button>
        </form>

        <div class="mt-5 flex flex-wrap gap-2">
          @for (t of towns; track t) {
            <a [routerLink]="['/listings']" [queryParams]="{town: t}" class="rounded-full border border-mabati-200 text-ink-500 text-sm px-3.5 py-1.5 hover:border-murram-400 hover:text-murram-600 transition-colors">{{ t }}</a>
          }
        </div>
      </div>

      <!-- Signature: stamped listing card on a surveyor's-map textured field -->
      <div class="relative hidden lg:flex items-center justify-center fade-up" style="animation-delay: 120ms">
        <div class="absolute inset-0 rounded-3xl bg-tea-500"
             style="background-image: radial-gradient(circle, rgba(237,234,225,0.18) 1px, transparent 1px); background-size: 22px 22px;"></div>
        <div class="relative m-10 w-full max-w-sm rounded-2xl bg-mist-50 shadow-2xl shadow-tea-900/30 p-6 rotate-2 hover:rotate-0 transition-transform duration-500">
          <div class="flex items-start justify-between">
            <div>
              <p class="font-display text-xl text-ink-900">Riverside Apartments</p>
              <p class="text-sm text-mabati-500 mt-0.5">Embu &middot; 2 bd &middot; 1 ba</p>
            </div>
            <span class="stamp text-tea-600">Vacant</span>
          </div>
          <div class="mt-5 h-32 rounded-xl bg-mabati-100 border border-mabati-200 flex items-center justify-center">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="text-mabati-400" stroke-width="1.5"><path d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          <div class="mt-5 flex items-baseline justify-between border-t border-dashed border-mabati-300 pt-4">
            <span class="font-mono text-2xl text-ink-900">KES 15,000</span>
            <span class="text-xs text-mabati-400 font-mono">/ month</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Value props -->
  <section class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
    <div class="grid sm:grid-cols-3 gap-px bg-mabati-200 rounded-2xl overflow-hidden border border-mabati-200">
      @for (f of features; track f.title; let i = $index) {
        <div class="bg-mist-50 p-8">
          <span class="font-mono text-xs text-murram-500">0{{ i + 1 }}</span>
          <h3 class="mt-3 font-display text-xl text-ink-900">{{ f.title }}</h3>
          <p class="mt-2.5 text-sm text-ink-500 leading-relaxed">{{ f.desc }}</p>
        </div>
      }
    </div>
  </section>

  <!-- CTA for landlords -->
  <section class="bg-ink-900">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 flex flex-col sm:flex-row items-center justify-between gap-8">
      <div>
        <span class="font-mono text-xs tracking-[0.2em] uppercase text-gold-400">For landlords</span>
        <h2 class="mt-3 font-display text-3xl sm:text-4xl text-mist-50">Own a rental property?</h2>
        <p class="mt-3 text-mabati-300 max-w-md">List your units for free, manage tenants and leases, and collect rent by M-Pesa or card — all from one dashboard.</p>
      </div>
      <a routerLink="/register" class="whitespace-nowrap rounded-full bg-gold-500 text-ink-900 font-semibold px-7 py-3.5 hover:bg-gold-400 transition-colors">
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
    { title: 'Verified listings', desc: 'Every property is tied to a real, phone-verified landlord account — no scams, no guesswork.' },
    { title: 'Digital leases', desc: 'Sign in and track your lease terms, due dates, and deposit status, anytime.' },
    { title: 'Pay rent instantly', desc: 'Pay by M-Pesa or card and keep a full, dated payment history — no lost receipts.' },
  ];

  constructor(private router: Router) {}

  search() {
    this.router.navigate(['/listings'], { queryParams: this.query ? { search: this.query } : {} });
  }
}
