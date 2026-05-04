import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../services/etudiant.service';

@Component({
  selector: 'app-detail-etudiant',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-etudiant.component.html',
  styleUrl: './detail-etudiant.component.css'
})
export class DetailEtudiantComponent implements OnInit {
  etudiant: any = null;
  etudiantId!: string;

  constructor(
    private etudiantService: EtudiantService,
    private activatedRoute: ActivatedRoute,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.etudiantId = this.activatedRoute.snapshot.paramMap.get('id')!;
    this.etudiantService.getEtudiantById(this.etudiantId).subscribe(
      data => {
        console.log(data);
        this.etudiant = data;
      },
      err => console.log(err)
    );
  }

  retourListe(): void {
    this.route.navigate(['etudiants']);
  }
}
