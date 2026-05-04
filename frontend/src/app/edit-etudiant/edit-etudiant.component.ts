import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../services/etudiant.service';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-edit-etudiant',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-etudiant.component.html',
  styleUrl: './edit-etudiant.component.css'
})
export class EditEtudiantComponent implements OnInit {
  formEtudiant!: FormGroup;
  submitted: boolean = false;
  etudiantId!: string;
  formations: any[] = [];

  constructor(
    private etudiantService: EtudiantService,
    private formationService: FormationService,
    private fb: FormBuilder,
    private route: Router,
    private activatedRoute: ActivatedRoute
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

    this.formationService.getListFormations().subscribe(
      data => { this.formations = data; },
      err => console.log(err)
    );

    this.etudiantId = this.activatedRoute.snapshot.paramMap.get('id')!;
    this.etudiantService.getEtudiantById(this.etudiantId).subscribe(
      data => {
        const formationId = data.formation && typeof data.formation === 'object'
          ? data.formation.id
          : data.formation;

        this.formEtudiant.patchValue({
          nom: data.nom,
          prenom: data.prenom,
          email: data.email,
          dateNaissance: data.dateNaissance ? data.dateNaissance.substring(0, 10) : '',
          telephone: data.telephone,
          formation: formationId || ''
        });
      },
      err => console.log(err)
    );
  }

  submit(): void {
    this.submitted = true;
    if (this.formEtudiant.invalid) return;

    this.etudiantService.updateEtudiant(this.etudiantId, this.formEtudiant.value).subscribe(
      data => {
        console.log('Étudiant mis à jour :', data);
        this.route.navigate(['etudiants']);
      },
      err => console.log(err)
    );
  }
}
