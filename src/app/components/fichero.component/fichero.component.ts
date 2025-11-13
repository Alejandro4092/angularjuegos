import { Component } from '@angular/core';
import { ServiceFiles } from '../../services/service.files';

@Component({
  selector: 'app-fichero',
  templateUrl: './fichero.component.html',
  styleUrls: ['./fichero.component.css'],
  standalone: false
})
export class FicheroComponent {
  selectedFile?: File;

  constructor(private servicioArchivos: ServiceFiles) {}

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedFile = input.files?.[0];
  }

  async subirArchivo(): Promise<void> {
    if (this.selectedFile) {
      const respuesta = await this.servicioArchivos.uploadFile(this.selectedFile);
      console.log('Archivo subido:', respuesta);
    }
  }
}
