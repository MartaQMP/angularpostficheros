import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Fichero } from '../models/fichero';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

@Injectable({
    providedIn: 'root',
})
export class FicheroService {
    constructor(private _http: HttpClient) {}

    subirFichero(fichero: Fichero): Observable<any> {
        let request = 'api/testingfiles';
        let header = new HttpHeaders().set('Content-Type', 'application/json');
        return this._http.post(environment.urlFicheros + request, fichero, { headers: header });
    }
}
