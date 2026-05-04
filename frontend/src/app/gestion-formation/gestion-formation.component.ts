import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-gestion-formation',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './gestion-formation.component.html',
  styleUrl: './gestion-formation.component.css'
})
export class GestionFormationComponent implements OnInit {
  formations: any[] = [];

  constructor(private formationService: FormationService) { }

  ngOnInit(): void {
    this.loadListFormations();
  }

  loadListFormations(): void {
    this.formationService.getListFormations().subscribe(
      data => {
        console.log(data);
        this.formations = data;
      },
      err => console.log(err)
    );
  }

  deleteFormation(formation: any): void {
    if (confirm('Voulez-vous vraiment supprimer cette formation ?')) {
      this.formationService.deleteFormation(formation.id).subscribe(
        () => {
          console.log('Formation supprimée avec succès');
          const index = this.formations.indexOf(formation);
          if (index !== -1) {
            this.formations.splice(index, 1);
          }
        },
        err => console.log(err)
      );
    }
  }
}
