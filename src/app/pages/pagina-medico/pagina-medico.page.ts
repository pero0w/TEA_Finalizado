import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagina-medico',
  templateUrl: 'pagina-medico.page.html',
  styleUrls: ['pagina-medico.page.scss'],
  standalone: false
})
export class PaginaMedicoPage {

  constructor(private router: Router) {}

  goTo(page: string) {
    this.router.navigate([page]);
  }
}