import { Component } from '@angular/core';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.scss'
})
export class UploadComponent {
  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    if (files.length > 0) {
      console.log('Files selected:', files);
      // Here you would typically call a service to upload to your FastAPI backend
    }
  }
}