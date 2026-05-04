import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormationService } from '../services/formation.service';

@Component({
  selector: 'app-ajout-formation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ajout-formation.component.html',
  styleUrl: './ajout-formation.component.css'
})
export class AjoutFormationComponent implements OnInit {
  formFormation!: FormGroup;
  submitted: boolean = false;

  constructor(
    private formationService: FormationService,//service API backend
    private fb: FormBuilder,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.formFormation = this.fb.group({
      nom: ['', Validators.required],
      niveau: ['', Validators.required],
      duree: ['', [Validators.required, Validators.min(1)]],
      description: ['']
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.formFormation.invalid) return;

    this.formationService.postFormation(this.formFormation.value).subscribe(
      data => {
        console.log('Formation ajoutée :', data);
        this.route.navigate(['formations']);
      },
      err => {
        console.log(err);
      }
    );
  }
}
