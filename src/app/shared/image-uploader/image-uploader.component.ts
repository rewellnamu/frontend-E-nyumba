import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UploadService } from '../../core/services/upload.service';

@Component({
  selector: 'app-image-uploader',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div>
    <div class="flex flex-wrap gap-3">
      @for (url of images; track url; let i = $index) {
        <div class="relative group h-24 w-24 rounded-lg overflow-hidden border border-mabati-200">
          <img [src]="url" class="h-full w-full object-cover" />
          <button type="button" (click)="remove(i)"
            class="absolute top-1 right-1 h-5 w-5 rounded-full bg-ink-900/70 text-mist-50 text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            ✕
          </button>
        </div>
      }

      <label class="h-24 w-24 rounded-lg border-2 border-dashed border-mabati-300 flex flex-col items-center justify-center text-mabati-400 hover:border-murram-400 hover:text-murram-600 cursor-pointer transition-colors text-xs text-center px-1">
        @if (uploading) {
          <span>Uploading…</span>
        } @else {
          <span class="text-xl">+</span><span>Add photo</span>
        }
        <input type="file" accept="image/png,image/jpeg,image/webp" multiple class="hidden" (change)="onSelect($event)" [disabled]="uploading" />
      </label>
    </div>
    @if (error) { <p class="mt-2 text-xs text-murram-600">{{ error }}</p> }
  </div>
  `,
})
export class ImageUploaderComponent {
  @Input() images: string[] = [];
  @Output() imagesChange = new EventEmitter<string[]>();

  uploading = false;
  error = '';

  constructor(private uploadService: UploadService) {}

  onSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    if (!files.length) return;

    this.uploading = true;
    this.error = '';

    this.uploadService.uploadMany(files).subscribe({
      next: (results) => {
        this.images = [...this.images, ...results.map((r) => r.url)];
        this.imagesChange.emit(this.images);
        this.uploading = false;
        input.value = '';
      },
      error: (err) => {
        this.error = err.error?.message ?? 'Upload failed. Please try again.';
        this.uploading = false;
        input.value = '';
      },
    });
  }

  remove(index: number) {
    this.images = this.images.filter((_, i) => i !== index);
    this.imagesChange.emit(this.images);
  }
}
