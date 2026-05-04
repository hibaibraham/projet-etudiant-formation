import { Routes } from '@angular/router';
import { GestionEtudiantComponent } from './gestion-etudiant/gestion-etudiant.component';
import { AjoutEtudiantComponent } from './ajout-etudiant/ajout-etudiant.component';
import { EditEtudiantComponent } from './edit-etudiant/edit-etudiant.component';
import { DetailEtudiantComponent } from './detail-etudiant/detail-etudiant.component';
import { GestionFormationComponent } from './gestion-formation/gestion-formation.component';
import { AjoutFormationComponent } from './ajout-formation/ajout-formation.component';
import { EditFormationComponent } from './edit-formation/edit-formation.component';

export const routes: Routes = [
  { path: 'etudiants', component: GestionEtudiantComponent },
  { path: 'etudiants/ajouter', component: AjoutEtudiantComponent },
  { path: 'etudiants/edit/:id', component: EditEtudiantComponent },
  { path: 'etudiants/detail/:id', component: DetailEtudiantComponent },
  { path: 'formations', component: GestionFormationComponent },
  { path: 'formations/ajouter', component: AjoutFormationComponent },
  { path: 'formations/edit/:id', component: EditFormationComponent },
  { path: '', redirectTo: 'etudiants', pathMatch: 'full' }
];
