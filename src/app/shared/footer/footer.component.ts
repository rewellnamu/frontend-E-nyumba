import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
  <footer class="border-t border-slate-200 bg-slate-50 mt-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid gap-8 sm:grid-cols-3">
      <div>
        <div class="flex items-center gap-2 font-extrabold text-lg text-emerald-700">
          <span class="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-white text-sm">E</span>
          E-Nyumba
        </div>
        <p class="mt-3 text-sm text-slate-500">Find and manage rental homes across Embu and the Mt. Kenya region — built for landlords and tenants alike.</p>
      </div>
      <div>
        <h4 class="font-semibold text-slate-800 text-sm">Explore</h4>
        <ul class="mt-3 space-y-2 text-sm text-slate-500">
          <li><a routerLink="/listings" class="hover:text-emerald-700">Browse listings</a></li>
          <li><a routerLink="/register" class="hover:text-emerald-700">List your property</a></li>
        </ul>
      </div>
      <div>
        <h4 class="font-semibold text-slate-800 text-sm">Company</h4>
        <p class="mt-3 text-sm text-slate-500">&copy; {{ year }} E-Nyumba. All rights reserved.</p>
      </div>
    </div>
  </footer>
  `,
})
export class FooterComponent {
  year = new Date().getFullYear();
}
