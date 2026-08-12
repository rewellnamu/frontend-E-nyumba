import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/services/auth.service';
import { VerifyBannerComponent } from '../shared/verify-banner/verify-banner.component';

@Component({
  selector: 'app-landlord-layout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, VerifyBannerComponent],
  template: `
  <div class="min-h-screen flex bg-slate-50">
    <aside class="hidden lg:flex lg:flex-col w-64 shrink-0 border-r border-slate-200 bg-white">
      <a routerLink="/" class="h-16 flex items-center gap-2 px-6 font-extrabold text-lg text-emerald-700 border-b border-slate-100">
        <span class="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">E</span> E-Nyumba
      </a>
      <nav class="flex-1 px-3 py-6 space-y-1 text-sm font-medium text-slate-600">
        <a routerLink="/landlord" routerLinkActive="bg-emerald-50 text-emerald-700" [routerLinkActiveOptions]="{exact:true}" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition">📊 Overview</a>
        <a routerLink="/landlord/properties" routerLinkActive="bg-emerald-50 text-emerald-700" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition">🏢 Properties</a>
        <a routerLink="/landlord/leases" routerLinkActive="bg-emerald-50 text-emerald-700" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition">📄 Leases</a>
        <a routerLink="/landlord/payments" routerLinkActive="bg-emerald-50 text-emerald-700" class="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-50 transition">💳 Payments</a>
      </nav>
      <div class="p-4 border-t border-slate-100">
        <p class="text-sm font-semibold text-slate-800">{{ auth.user()?.firstName }} {{ auth.user()?.lastName }}</p>
        <p class="text-xs text-slate-400 truncate">{{ auth.user()?.email }}</p>
        <button (click)="auth.logout()" class="mt-3 w-full text-left text-sm font-medium text-red-600 hover:underline">Log out</button>
      </div>
    </aside>

    <div class="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 flex justify-around py-2">
      <a routerLink="/landlord" routerLinkActive="text-emerald-700" [routerLinkActiveOptions]="{exact:true}" class="flex flex-col items-center text-[11px] text-slate-500 px-2">📊 Overview</a>
      <a routerLink="/landlord/properties" routerLinkActive="text-emerald-700" class="flex flex-col items-center text-[11px] text-slate-500 px-2">🏢 Properties</a>
      <a routerLink="/landlord/leases" routerLinkActive="text-emerald-700" class="flex flex-col items-center text-[11px] text-slate-500 px-2">📄 Leases</a>
      <a routerLink="/landlord/payments" routerLinkActive="text-emerald-700" class="flex flex-col items-center text-[11px] text-slate-500 px-2">💳 Payments</a>
    </div>

    <div class="flex-1 min-w-0">
      <header class="lg:hidden h-16 flex items-center justify-between px-4 bg-white border-b border-slate-200">
        <span class="font-bold text-emerald-700">E-Nyumba</span>
        <button (click)="auth.logout()" class="text-sm font-semibold text-red-600">Log out</button>
      </header>
      <main class="p-4 sm:p-8 pb-20 lg:pb-8"><app-verify-banner /><router-outlet /></main>
    </div>
  </div>
  `,
})
export class LandlordLayoutComponent {
  constructor(public auth: AuthService) {}
}
