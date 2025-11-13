import { Component,OnInit } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { ServiceFutbol } from '../../services/service.futobol';
import { Equipo } from '../../models/equipo';
import { Jugador } from '../../models/jugador';
import { ActivatedRoute, Params } from '@angular/router';
import { DatosEquipo } from '../../models/datosequipo';

@Component({
  selector: 'app-equipo.component',
  standalone: false,
  templateUrl: './equipo.component.html',
  styleUrl: './equipo.component.css',
})
export class EquipoComponent implements OnInit{
  public dataequipo!: DatosEquipo;
  constructor(private _service:ServiceFutbol, private _activeRoute:ActivatedRoute){}

  ngOnInit(): void {
    this._activeRoute.params.subscribe((params:Params)=>{
      let idEquipo=parseInt(params['idequipo']);
      // Mantengo la implementación anterior comentada para no perderla:
      /*
      let datos:DatosEquipo;
      datos=new DatosEquipo();
      this._service.findEquipo(idEquipo).subscribe(response=>{
        response.descripcion=response.descripcion.substring(0,250);
        datos.equipo=response;
      })
      this._service.getJugadoresEquipo(idEquipo).subscribe(response=>{
        datos.jugadores=response;
      })
      this.dataequipo=datos;
      */

      // Nueva implementación: usar el método `getData` que devuelve
      // un objeto combinado con jugadores (client) y equipo (otherdata).
      this._activeRoute.params.subscribe((params: Params) => {
      let idEquipo = parseInt(params['idequipo']);
      this._service.getDatosEquipo(idEquipo).subscribe(data => {
        data.equipo.descripcion = data.equipo.descripcion.substring(0, 250);
        this.dataequipo = data;
      });
    })

    })
 
    
  }

}
