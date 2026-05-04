import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../services/etudiant.service';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-ajout-etudiant',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ajout-etudiant.component.html',
  styleUrl: './ajout-etudiant.component.css'
})
export class AjoutEtudiantComponent implements OnInit {
  formEtudiant!: FormGroup;
  submitted: boolean = false;
  formations: any[] = [];

  constructor(
    private etudiantService: EtudiantService,// Service API étudiants
    private formationService: FormationService,// Service API formations
    private fb: FormBuilder,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.formEtudiant = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dateNaissance: [''],
      telephone: [''],
      formation: ['']
    });

    this.formationService.getListFormations().subscribe(//appel API backend
      data => { this.formations = data; },
      err => console.log(err)
    );
  }

  submit(): void {
    this.submitted = true;
    if (this.formEtudiant.invalid) return;

    this.etudiantService.postEtudiant(this.formEtudiant.value).subscribe(
      data => {
        console.log('Étudiant ajouté :', data);
        this.route.navigate(['etudiants']);
      },
      err => {
        console.log(err);
      }
    );
  }
}
