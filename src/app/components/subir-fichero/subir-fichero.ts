import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FicheroService } from '../../services/fichero-service';
import { Fichero } from '../../models/fichero';

@Component({
    selector: 'app-subir-fichero',
    imports: [FormsModule],
    templateUrl: './subir-fichero.html',
    styleUrl: './subir-fichero.css',
})
export class SubirFichero {
    public ficheroSubir!: string;
    public ficheroNombre!: string;
    @ViewChild('fichero') fichero!: ElementRef;

    constructor(private _service: FicheroService) {}

    subirArchivo(): void {
        let file = this.fichero.nativeElement.files[0];
        let miPath = this.fichero.nativeElement.value.split('\\');
        let ficheroNombre = miPath[2];
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            let base64 = (reader.result as string).split(',')[1];
            let archivo: Fichero = {
                fileName: ficheroNombre,
                fileContent: base64,
            };
            this._service.subirFichero(archivo).subscribe(() => console.log('Subido'));
        };
    }
}
