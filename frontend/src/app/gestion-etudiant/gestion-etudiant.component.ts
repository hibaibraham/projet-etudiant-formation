import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EtudiantService } from '../services/etudiant.service';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-gestion-etudiant',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './gestion-etudiant.component.html',
  styleUrl: './gestion-etudiant.component.css'
})
export class GestionEtudiantComponent implements OnInit {
  etudiants: any[] = [];
  formations: any[] = [];
  searchNom: string = '';
  selectedFormation: string = '';

  constructor(
    private etudiantService: EtudiantService,
    private formationService: FormationService
  ) { }

  ngOnInit(): void {
    this.loadFormations();
    this.loadListEtudiants();
  }

  loadFormations(): void {
    this.formationService.getListFormations().subscribe(
      data => { this.formations = data; },
      err => console.log(err)
    );
  }

  loadListEtudiants(): void {
    this.etudiantService.getListEtudiants(this.searchNom, this.selectedFormation).subscribe(
      data => {
        console.log(data);
        this.etudiants = data;
      },
      err => console.log(err)
    );
  }

  onSearch(): void {
    this.loadListEtudiants();
  }

  getFormationNom(etudiant: any): string {
    if (etudiant.formation && typeof etudiant.formation === 'object') {
      return etudiant.formation.nom;
    }
    return '—';
  }

  deleteEtudiant(etudiant: any): void {
    if (confirm('Voulez-vous vraiment supprimer cet étudiant ?')) {
      this.etudiantService.deleteEtudiant(etudiant.id).subscribe(
        () => {
          console.log('Étudiant supprimé avec succès');
          const index = this.etudiants.indexOf(etudiant);
          if (index !== -1) {
            this.etudiants.splice(index, 1);
          }
        },
        err => console.log(err)
      );
    }
  }
}
