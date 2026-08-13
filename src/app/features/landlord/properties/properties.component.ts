import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PropertyService } from '../../../core/services/property.service';
import { Property } from '../../../core/models';
import { ImageUploaderComponent } from '../../../shared/image-uploader/image-uploader.component';

@Component({
  selector: 'app-landlord-properties',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, ImageUploaderComponent],
  template: `
  <div class="flex items-center justify-between">
    <h1 class="font-display text-3xl text-ink-900">Your Properties</h1>
    <button (click)="showForm = !showForm" class="rounded-full bg-ink-900 text-mist-50 text-sm font-semibold px-4 py-2.5 hover:bg-murram-600 transition-colors">
      {{ showForm ? 'Cancel' : '+ Add Property' }}
    </button>
  </div>

  @if (showForm) {
    <form [formGroup]="form" (ngSubmit)="submit()" class="mt-6 bg-white rounded-2xl border border-mabati-200 shadow-sm p-6 grid sm:grid-cols-2 gap-4">
      <div class="sm:col-span-2">
        <label class="text-sm font-medium text-ink-700">Title</label>
        <input formControlName="title" placeholder="e.g. Riverside Apartments" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      </div>
      <div class="sm:col-span-2">
        <label class="text-sm font-medium text-ink-700">Description</label>
        <textarea formControlName="description" rows="3" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400"></textarea>
      </div>
      <div>
        <label class="text-sm font-medium text-ink-700">Property type</label>
        <select formControlName="propertyType" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400">
          <option value="apartment">Apartment</option>
          <option value="bedsitter">Bedsitter</option>
          <option value="maisonette">Maisonette</option>
          <option value="bungalow">Bungalow</option>
          <option value="commercial">Commercial</option>
        </select>
      </div>
      <div>
        <label class="text-sm font-medium text-ink-700">Town</label>
        <input formControlName="town" placeholder="Embu" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      </div>
      <div class="sm:col-span-2">
        <label class="text-sm font-medium text-ink-700">Address</label>
        <input formControlName="address" placeholder="Along Kubu-Kubu Road" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      </div>
      <div class="sm:col-span-2">
        <label class="text-sm font-medium text-ink-700">Amenities (comma-separated)</label>
        <input formControlName="amenitiesRaw" placeholder="Water, Electricity, Parking" class="mt-1.5 w-full rounded-lg border border-mabati-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-murram-400" />
      </div>
      <div class="sm:col-span-2">
        <label class="text-sm font-medium text-ink-700">Photos</label>
        <div class="mt-1.5"><app-image-uploader [images]="newImages" (imagesChange)="newImages = $event" /></div>
      </div>
      <div class="sm:col-span-2">
        <button type="submit" [disabled]="form.invalid || saving" class="rounded-full bg-ink-900 text-mist-50 text-sm font-semibold px-5 py-2.5 hover:bg-murram-600 transition-colors disabled:opacity-50">
          {{ saving ? 'Saving...' : 'Create Property' }}
        </button>
      </div>
    </form>
  }

  @if (!loading && !properties.length) {
    <div class="mt-8 rounded-2xl border border-dashed border-mabati-300 p-10 text-center text-mabati-500">No properties yet — add your first one above.</div>
  }

  <div class="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
    @for (p of properties; track p.id) {
      <div class="rounded-2xl border border-mabati-200 bg-white shadow-sm overflow-hidden">
        <a [routerLink]="['/landlord/properties', p.id]" class="block hover:bg-mabati-50/50 transition-colors">
          @if (p.images.length) {
            <img [src]="p.images[0]" class="h-32 w-full object-cover" />
          }
          <div class="p-5">
          <div class="flex items-center justify-between">
            <p class="font-display text-ink-900 truncate">{{ p.title }}</p>
            <span class="stamp text-[10px]" [class.text-tea-600]="p.isPublished" [class.text-mabati-400]="!p.isPublished">
              {{ p.isPublished ? 'Live' : 'Hidden' }}
            </span>
          </div>
          <p class="text-sm text-mabati-500 mt-1">{{ p.town }}</p>
          <p class="font-mono text-xs text-mabati-400 mt-2.5">{{ p._count?.units ?? p.units.length }} units</p>
          </div>
        </a>
        <div class="px-5 pb-4 flex gap-3">
          <button (click)="togglePublish(p)" class="text-xs font-semibold text-mabati-500 hover:text-murram-600 transition-colors">{{ p.isPublished ? 'Unpublish' : 'Publish' }}</button>
          <span class="text-mabati-200">|</span>
          <button (click)="remove(p)" class="text-xs font-semibold text-murram-500 hover:text-murram-700 transition-colors">Delete</button>
        </div>
      </div>
    }
  </div>
  `,
})
export class LandlordPropertiesComponent implements OnInit {
  properties: Property[] = [];
  loading = true;
  showForm = false;
  saving = false;
  newImages: string[] = [];

  form: ReturnType<FormBuilder['group']>;

  constructor(private fb: FormBuilder, private propertyService: PropertyService) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      propertyType: ['apartment', Validators.required],
      town: ['Embu', Validators.required],
      address: ['', Validators.required],
      amenitiesRaw: [''],
    });
  }

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.propertyService.getMine().subscribe((res) => { this.properties = res; this.loading = false; });
  }

  submit() {
    if (this.form.invalid) return;
    this.saving = true;
    const { amenitiesRaw, ...rest } = this.form.getRawValue();
    const amenities = (amenitiesRaw ?? '').split(',').map((a: string) => a.trim()).filter(Boolean);
    this.propertyService.create({ ...rest, amenities, images: this.newImages } as any).subscribe({
      next: () => { this.saving = false; this.showForm = false; this.newImages = []; this.form.reset({ propertyType: 'apartment', town: 'Embu' }); this.load(); },
      error: () => { this.saving = false; },
    });
  }

  togglePublish(p: Property) {
    this.propertyService.togglePublish(p.id).subscribe(() => this.load());
  }

  remove(p: Property) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    this.propertyService.remove(p.id).subscribe(() => this.load());
  }
}
