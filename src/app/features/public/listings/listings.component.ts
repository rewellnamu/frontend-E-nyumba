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
  <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
    <div class="flex items-baseline gap-3">
      <h1 class="font-display text-3xl sm:text-4xl text-ink-900">Browse Listings</h1>
      <span class="font-mono text-sm text-mabati-400">{{ data?.total ?? 0 }} vacant units</span>
    </div>

    <!-- Filters -->
    <div class="mt-7 grid grid-cols-2 sm:grid-cols-5 gap-3 bg-mabati-50 rounded-2xl p-4 border border-mabati-200">
      <input [(ngModel)]="filters.search" (change)="load()" placeholder="Search location..." class="col-span-2 sm:col-span-1 rounded-lg border border-mabati-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      <input [(ngModel)]="filters.town" (change)="load()" placeholder="Town" class="rounded-lg border border-mabati-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      <select [(ngModel)]="filters.bedrooms" (change)="load()" class="rounded-lg border border-mabati-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400">
        <option [ngValue]="undefined">Bedrooms</option>
        @for (n of [0,1,2,3,4]; track n) { <option [ngValue]="n">{{ n === 0 ? 'Bedsitter' : n + ' bd' }}</option> }
      </select>
      <input [(ngModel)]="filters.maxPrice" (change)="load()" type="number" placeholder="Max rent (KES)" class="rounded-lg border border-mabati-200 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      <button (click)="load()" class="rounded-lg bg-ink-900 text-mist-50 text-sm font-semibold hover:bg-murram-600 transition-colors">Apply</button>
    </div>

    <!-- Results -->
    @if (loading) {
      <div class="mt-14 text-center text-mabati-400 font-mono text-sm">Loading listings&hellip;</div>
    } @else if (!data?.items?.length) {
      <div class="mt-20 text-center">
        <p class="text-mabati-500">No listings match your search yet.</p>
      </div>
    } @else {
      <div class="mt-9 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (p of data!.items; track p.id) {
          <a [routerLink]="['/listings', p.id]" class="group rounded-2xl border border-mabati-200 bg-white overflow-hidden shadow-sm hover:shadow-lg hover:border-murram-300 transition-all">
            <div class="relative h-44">
              @if (p.images.length) {
                <img [src]="p.images[0]" class="h-full w-full object-cover" />
              } @else {
                <div class="h-full w-full bg-tea-500 flex items-center justify-center" style="background-image: radial-gradient(circle, rgba(237,234,225,0.18) 1px, transparent 1px); background-size: 18px 18px;">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="text-mist-100" stroke-width="1.5"><path d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </div>
              }
              <span class="stamp absolute top-3 right-3 bg-mist-50/95 text-tea-600 text-[10px]">{{ p.units.length }} vacant</span>
            </div>
            <div class="p-4">
              <h3 class="font-display text-lg text-ink-900 group-hover:text-murram-600 transition-colors truncate">{{ p.title }}</h3>
              <p class="text-sm text-mabati-500 mt-0.5">{{ p.town }}, {{ p.county }}</p>
              <p class="mt-3 font-mono text-murram-600 font-semibold">
                KES {{ minRent(p) | number }} <span class="text-xs font-sans font-normal text-mabati-400">/ month from</span>
              </p>
            </div>
          </a>
        }
      </div>

      <!-- Pagination -->
      @if (data!.totalPages > 1) {
        <div class="mt-12 flex justify-center gap-2">
          @for (pg of pages(); track pg) {
            <button (click)="goToPage(pg)"
              [class.bg-ink-900]="pg === data!.page" [class.text-mist-50]="pg === data!.page" [class.border-ink-900]="pg === data!.page"
              class="h-9 w-9 rounded-full text-sm font-mono border border-mabati-300 hover:border-murram-400 transition-colors">{{ pg }}</button>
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
