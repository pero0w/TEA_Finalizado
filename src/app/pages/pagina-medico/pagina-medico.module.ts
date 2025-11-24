import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { PaginaMedicoPageRoutingModule } from './pagina-medico-routing.module';
import { PaginaMedicoPage } from './pagina-medico.page';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PaginaMedicoPageRoutingModule,
  ],
  declarations: [PaginaMedicoPage]
})
export class PaginaMedicoPageModule {}
