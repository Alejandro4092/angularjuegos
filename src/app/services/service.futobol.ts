import { Equipo } from "../models/equipo"
import { Jugador } from "../models/jugador"
import { DatosEquipo } from "../models/datosequipo"
import { environment } from "../../environments/environment"
import { Injectable } from "@angular/core"
import { Observable, forkJoin, Observer, of } from "rxjs"
import { delay } from "rxjs/operators"
import { HttpClient } from "@angular/common/http"

export class ServerResponse {
    client: Array<Jugador> = [];
    otherdata: Equipo = {} as Equipo;
}

@Injectable({ providedIn: 'root' })
export class ServiceFutbol {
    constructor(private _http: HttpClient) { }
    getJugadoresEquipo(idEquipo: number): Observable<Array<Jugador>> {
        let request = "api/jugadores/jugadoresequipos/" + idEquipo;
        let url = environment.urlApiEjemplos + request;
        return this._http.get<Array<Jugador>>(url);

    }

    findEquipo(idEquipo: number): Observable<Equipo> {
        let request = "api/equipos/" + idEquipo;
        let url = environment.urlApiEjemplos + request;
        return this._http.get<Equipo>(url);
    }





    getEquipos(): Observable<Array<Equipo>> {
        let request = "api/equipos";
        let url = environment.urlApiEjemplos + request;
        return this._http.get<Array<Equipo>>(url);

    }


    getClientData(): Observable<any> {
        return of({ client: 'Client 1' });
    }

    

    getOtherData(): Observable<any> {
        // Fake server latency
        return of({ other: 'Aquí ponemos un retraso de 2 segundos' }).pipe(delay(2000));
    }

     getDatosEquipo(idEquipo: number): Observable<DatosEquipo> {
        const allOperations =  forkJoin(
        {
            requestEquipo: this.findEquipo(idEquipo),
            requestJugadores: this.getJugadoresEquipo(idEquipo)
        })
        const observable:Observable<DatosEquipo> = new Observable((observer:Observer<DatosEquipo>) => {
            allOperations.subscribe(({requestEquipo, requestJugadores}) => {
                const data = new DatosEquipo();
                data.equipo = requestEquipo;
                data.jugadores = requestJugadores;
                observer.next(data);
                observer.complete();
            });
        });
        return observable;
    }

}
