import { Component,OnInit } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { ServiceFutbol } from '../../services/service.futobol';
import { Equipo } from '../../models/equipo';
import { Jugador } from '../../models/jugador';
@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
})
export class MenuComponent implements OnInit {
  public equipos!:Array<Equipo>;
  constructor(private _service:ServiceFutbol) {}

  ngOnInit(): void {
    this.loadEquipos();
  }
  loadEquipos(){
    this._service.getEquipos().subscribe(response=>{
      this.equipos=response;
    })
  }

}
