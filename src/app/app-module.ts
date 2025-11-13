import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app.routing';
import { HttpClientModule } from '@angular/common/http';
import { App } from './app';
import { FicheroComponent } from './components/fichero.component/fichero.component';

@NgModule({
  declarations: [
    App,
    FicheroComponent
   
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    
],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
