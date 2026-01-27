import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.scss',
})
export class Formulaire implements OnInit {
  formulaire: FormGroup;

  dataRegions: any[] = [];
  dataDepartements: any[] = [];
  dataCommunes: any[] = [];

  constructor(
    private fb: FormBuilder,
    private data: DataService,
    private cdr: ChangeDetectorRef,
  ) {
    this.formulaire = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      region: ['', [Validators.required]],
      departement: [{ value: '', disabled: true }, [Validators.required]],
      commune: [{ value: '', disabled: true }, [Validators.required]],
      sujet: ['', [Validators.required, Validators.maxLength(100)]],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(300)]],
    });
  }

  ngOnInit(): void {
    this.data.fetchRegions().subscribe({
      next: (response) => {
        this.dataRegions = response as any[];
        this.dataRegions.sort((a, b) => a.nom.localeCompare(b.nom));

        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des régions', err);
      },
    });
  }

  onRegionChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const codeRegion = selectElement.value;

    this.formulaire.get('departement')?.setValue('');
    this.formulaire.get('departement')?.disable();
    this.formulaire.get('commune')?.setValue('');
    this.formulaire.get('commune')?.disable();

    if (codeRegion) {
      this.data.fetchDepartements(codeRegion).subscribe({
        next: (response) => {
          this.dataDepartements = response as any[];
          this.dataCommunes = [];
          if (this.dataDepartements.length > 0) {
            this.formulaire.get('departement')?.enable();
          }
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des départements', err);
        },
      });
    } else {
      this.dataDepartements = [];
      this.dataCommunes = [];
    }
  }

  onDepartementChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const codeDepartement = selectElement.value;

    this.formulaire.get('commune')?.setValue('');
    this.formulaire.get('commune')?.disable();

    if (codeDepartement) {
      this.data.fetchCommunes(codeDepartement).subscribe({
        next: (response) => {
          this.dataCommunes = response as any[];
          if (this.dataCommunes.length > 0) {
            this.formulaire.get('commune')?.enable();
          }
          this.cdr.detectChanges();
        },
        error: (err) => {
          console.error('Erreur lors de la récupération des communes', err);
        },
      });
    } else {
      this.dataCommunes = [];
    }
  }

  maFonction(e: Event) {
    let value = (e.target as HTMLSelectElement).value;
    console.log(value);
  }

  soumettre(): void {
    if (this.formulaire.valid) {
      console.log(this.formulaire.value);
      let formData = new FormData();
      const region = this.dataRegions.find((r) => r.code == this.formulaire.value.region);
      const departement = this.dataDepartements.find(
        (d) => d.code == this.formulaire.value.departement,
      );
      const commune = this.dataCommunes.find((c) => c.code == this.formulaire.value.commune);

      for (let key in this.formulaire.value) {
        let value = this.formulaire.value[key];
        if (key === 'region' && region) value = region.nom;
        if (key === 'departement' && departement) value = departement.nom;
        if (key === 'commune' && commune) value = commune.nom;
        formData.append(key, value);
      }
      this.data.envoyerFormulaire(formData).subscribe({
        next: (response) => {
          document.getElementById('monFormulaire')?.remove();
          console.log(response);
          let maReponse = JSON.parse(response);
          if (maReponse.success) {
            document.getElementById('confirmation')?.classList.remove('d-none');
          } else {
            document.getElementById('erreur')?.classList.remove('d-none');
          }
        },
        error: (err) => {
          switch (err.status) {
            case 401:
              console.log('Erreur 401: Unauthorized');
              break;
            case 403:
              console.log('Erreur 403: Forbidden');
              break;
          }
        },
      });
    } else {
      console.log('Formulaire invalide');
    }
  }
}
