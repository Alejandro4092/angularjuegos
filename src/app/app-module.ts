import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app.routing';
import { HttpClientModule } from '@angular/common/http';
import { App } from './app';
import { FicheroComponent } from './components/fichero.component/fichero.component';
import { MenuComponent } from './components/menu.component/menu.component';
import { HomeComponent } from './components/home.component/home.component';
import { EquipoComponent } from './components/equipo.component/equipo.component';
import { ServiceFutbol } from './services/service.futobol';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    App,
    FicheroComponent,
    MenuComponent,
  
    HomeComponent,
    EquipoComponent
   
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule
    
],
  providers: [
    ServiceFutbol,
    provideHttpClient(),
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
