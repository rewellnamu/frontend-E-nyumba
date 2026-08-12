import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { PropertyService } from '../../../core/services/property.service';
import { PaginatedProperties } from '../../../core/models';

@Component({
  selector: 'app-listings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
    <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">Browse Listings</h1>
    <p class="mt-1 text-slate-500">{{ data?.total ?? 0 }} vacant units available</p>

    <!-- Filters -->
    <div class="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 bg-slate-50 rounded-2xl p-4 border border-slate-100">
      <input [(ngModel)]="filters.search" (change)="load()" placeholder="Search location..." class="col-span-2 sm:col-span-1 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
      <input [(ngModel)]="filters.town" (change)="load()" placeholder="Town" class="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
      <select [(ngModel)]="filters.bedrooms" (change)="load()" class="rounded-lg border border-slate-200 px-3 py-2 text-sm">
        <option [ngValue]="undefined">Bedrooms</option>
        @for (n of [0,1,2,3,4]; track n) { <option [ngValue]="n">{{ n === 0 ? 'Bedsitter' : n + ' bd' }}</option> }
      </select>
      <input [(ngModel)]="filters.maxPrice" (change)="load()" type="number" placeholder="Max rent (KES)" class="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
      <button (click)="load()" class="rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700">Apply</button>
    </div>

    <!-- Results -->
    @if (loading) {
      <div class="mt-10 text-center text-slate-400">Loading listings...</div>
    } @else if (!data?.items?.length) {
      <div class="mt-16 text-center">
        <p class="text-slate-500">No listings match your search yet.</p>
      </div>
    } @else {
      <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (p of data!.items; track p.id) {
          <a [routerLink]="['/listings', p.id]" class="group rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-lg transition">
            @if (p.images.length) {
              <img [src]="p.images[0]" class="h-44 w-full object-cover" />
            } @else {
              <div class="h-44 bg-gradient-to-br from-emerald-100 to-teal-100 flex items-center justify-center text-4xl">
                🏘️
              </div>
            }
            <div class="p-4">
              <div class="flex items-center justify-between">
                <h3 class="font-semibold text-slate-900 group-hover:text-emerald-700 transition truncate">{{ p.title }}</h3>
                <span class="text-xs font-medium text-slate-400">{{ p.units.length }} vacant</span>
              </div>
              <p class="text-sm text-slate-500 mt-1">{{ p.town }}, {{ p.county }}</p>
              <p class="mt-3 text-emerald-700 font-bold">
                KES {{ minRent(p) | number }} <span class="text-xs font-normal text-slate-400">/ month from</span>
              </p>
            </div>
          </a>
        }
      </div>

      <!-- Pagination -->
      @if (data!.totalPages > 1) {
        <div class="mt-10 flex justify-center gap-2">
          @for (pg of pages(); track pg) {
            <button (click)="goToPage(pg)" [class.bg-emerald-600]="pg === data!.page" [class.text-white]="pg === data!.page"
              class="h-9 w-9 rounded-lg text-sm font-medium border border-slate-200 hover:bg-emerald-50">{{ pg }}</button>
          }
        </div>
      }
    }
  </div>
  `,
})
export class ListingsComponent implements OnInit {
  data: PaginatedProperties | null = null;
  loading = false;
  filters: { search?: string; town?: string; bedrooms?: number; maxPrice?: number; page?: number } = { page: 1 };

  constructor(private propertyService: PropertyService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe((qp) => {
      this.filters = { ...this.filters, ...qp, page: qp['page'] ? Number(qp['page']) : 1 };
      this.load();
    });
  }

  load() {
    this.loading = true;
    this.propertyService.searchPublic(this.filters).subscribe({
      next: (res) => { this.data = res; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }

  minRent(p: any): number {
    return Math.min(...p.units.map((u: any) => Number(u.rentAmount)));
  }

  pages(): number[] {
    return Array.from({ length: this.data?.totalPages ?? 0 }, (_, i) => i + 1);
  }

  goToPage(pg: number) {
    this.router.navigate([], { queryParams: { ...this.filters, page: pg }, relativeTo: this.route });
  }
}
