import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagina-professor',
  templateUrl: 'pagina-professor.page.html',
  styleUrls: ['pagina-professor.page.scss'],
  standalone: false
})
export class PaginaProfessorPage {

  constructor(private router: Router) {}

  goTo(page: string) {
    this.router.navigate([page]);
  }
}