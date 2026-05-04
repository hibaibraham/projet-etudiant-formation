import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-edit-formation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-formation.component.html',
  styleUrl: './edit-formation.component.css'
})
export class EditFormationComponent implements OnInit {
  formFormation!: FormGroup;
  submitted: boolean = false;
  formationId!: string;

  constructor(
    private formationService: FormationService,
    private fb: FormBuilder,
    private route: Router,
    private activatedRoute: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.formFormation = this.fb.group({
      nom: ['', Validators.required],
      niveau: ['', Validators.required],
      duree: ['', [Validators.required, Validators.min(1)]],
      description: ['']
    });

    this.formationId = this.activatedRoute.snapshot.paramMap.get('id')!;
    this.formationService.getFormationById(this.formationId).subscribe(
      data => {
        this.formFormation.patchValue({
          nom: data.nom,
          niveau: data.niveau,
          duree: data.duree,
          description: data.description
        });
      },
      err => console.log(err)
    );
  }

  submit(): void {
    this.submitted = true;
    if (this.formFormation.invalid) return;

    this.formationService.updateFormation(this.formationId, this.formFormation.value).subscribe(
      data => {
        console.log('Formation mise à jour :', data);
        this.route.navigate(['formations']);
      },
      err => console.log(err)
    );
  }
}
