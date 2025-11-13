import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home.component/home.component';
import { EquipoComponent } from './components/equipo.component/equipo.component';

const routes: Routes = [
  { path: '',component:HomeComponent  },
  { path: 'equipo/:idequipo',component:EquipoComponent  },

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
