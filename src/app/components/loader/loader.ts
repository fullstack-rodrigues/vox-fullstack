import { Component, inject } from '@angular/core';
import { LoaderService } from './loader.service';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'vox-loader',
  imports: [
    MatProgressSpinner
  ],
  templateUrl: './loader.html',
  styleUrl: './loader.scss'
})
export class Loader {
  loadingService = inject(LoaderService);
  loading = this.loadingService.loading;

}
