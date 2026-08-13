import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models';

@Component({
  selector: 'app-listing-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  @if (property) {
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10">
      <a routerLink="/listings" class="font-mono text-xs tracking-widest uppercase text-mabati-500 hover:text-murram-600 transition-colors">&larr; Back to listings</a>

      @if (property.images.length) {
        <div class="mt-4 grid grid-cols-4 gap-2 h-64 sm:h-80">
          <img [src]="property.images[0]" class="col-span-4 sm:col-span-3 h-full w-full object-cover rounded-2xl" />
          @if (property.images.length > 1) {
            <div class="hidden sm:grid col-span-1 grid-rows-3 gap-2 h-full">
              @for (img of property.images.slice(1, 4); track img) {
                <img [src]="img" class="h-full w-full object-cover rounded-xl" />
              }
            </div>
          }
        </div>
      } @else {
        <div class="mt-4 h-64 sm:h-80 rounded-2xl bg-tea-500 flex items-center justify-center" style="background-image: radial-gradient(circle, rgba(237,234,225,0.18) 1px, transparent 1px); background-size: 22px 22px;">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" class="text-mist-100" stroke-width="1.5"><path d="M3 10.5L12 3l9 7.5M5 9.5V21h14V9.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
        </div>
      }

      <div class="mt-9 grid lg:grid-cols-3 gap-10">
        <div class="lg:col-span-2">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h1 class="font-display text-3xl sm:text-4xl text-ink-900">{{ property.title }}</h1>
              <p class="text-mabati-500 mt-1.5">{{ property.address }}, {{ property.town }}, {{ property.county }}</p>
            </div>
            <span class="stamp whitespace-nowrap text-tea-600">{{ property.propertyType }}</span>
          </div>

          <p class="mt-7 text-ink-700 leading-relaxed">{{ property.description }}</p>

          @if (property.amenities.length) {
            <div class="mt-7 flex flex-wrap gap-2">
              @for (a of property.amenities; track a) {
                <span class="rounded-full bg-mabati-100 text-ink-500 text-xs font-medium px-3.5 py-1.5">{{ a }}</span>
              }
            </div>
          }

          <h2 class="mt-11 font-display text-xl text-ink-900">Available Units</h2>
          <div class="mt-5 grid sm:grid-cols-2 gap-4">
            @for (u of property.units; track u.id) {
              <div class="rounded-xl border border-mabati-200 shadow-sm overflow-hidden" [class.opacity-50]="u.status !== 'VACANT'">
                @if (u.images.length) {
                  <img [src]="u.images[0]" class="h-32 w-full object-cover" />
                }
                <div class="p-4">
                <div class="flex justify-between items-center">
                  <span class="font-display text-ink-900">Unit {{ u.unitNumber }}</span>
                  <span class="stamp text-[10px]" [class.text-tea-600]="u.status === 'VACANT'" [class.text-mabati-400]="u.status !== 'VACANT'">
                    {{ u.status === 'VACANT' ? 'Vacant' : 'Occupied' }}
                  </span>
                </div>
                <p class="text-sm text-mabati-500 mt-1">{{ u.bedrooms }} bd &middot; {{ u.bathrooms }} ba</p>
                <p class="mt-2.5 font-mono text-murram-600 font-semibold">KES {{ +u.rentAmount | number }}<span class="text-xs font-sans font-normal text-mabati-400"> / month</span></p>
                <p class="text-xs text-mabati-400 font-mono mt-0.5">Deposit: KES {{ +u.depositAmount | number }}</p>
                </div>
              </div>
            }
          </div>
        </div>

        <!-- Contact card -->
        <div class="rounded-2xl border border-mabati-200 shadow-sm p-6 h-fit sticky top-24 bg-white">
          <h3 class="font-display text-lg text-ink-900">Contact the landlord</h3>
          @if (property.landlord) {
            <p class="mt-2 text-sm text-mabati-500">{{ property.landlord.firstName }} {{ property.landlord.lastName }}</p>
            <a [href]="'tel:' + property.landlord.phone" class="mt-5 block text-center rounded-full bg-ink-900 text-mist-50 font-semibold py-3 hover:bg-murram-600 transition-colors">
              Call {{ property.landlord.phone }}
            </a>
          }
          <a routerLink="/register" class="mt-3 block text-center rounded-full border border-mabati-300 text-ink-700 font-semibold py-3 hover:border-murram-400 hover:text-murram-600 transition-colors">
            Create a tenant account
          </a>
        </div>
      </div>
    </div>
  } @else if (loading) {
    <div class="py-28 text-center text-mabati-400 font-mono text-sm">Loading&hellip;</div>
  } @else {
    <div class="py-28 text-center text-mabati-500">Listing not found.</div>
  }
  `,
})
export class ListingDetailComponent implements OnInit {
  property: Property | null = null;
  loading = true;

  constructor(private route: ActivatedRoute, private propertyService: PropertyService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.propertyService.getPublicOne(id).subscribe({
      next: (p) => { this.property = p; this.loading = false; },
      error: () => { this.loading = false; },
    });
  }
}
