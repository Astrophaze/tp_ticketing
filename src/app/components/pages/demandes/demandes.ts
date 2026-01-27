import { Component, ChangeDetectorRef } from '@angular/core';
import { ListeDemandes } from '../../liste-demandes/liste-demandes';
import { DataService } from '../../../services/data-service';

@Component({
  selector: 'app-demandes',
  imports: [ListeDemandes],
  templateUrl: './demandes.html',
  styleUrl: './demandes.scss',
})
export class Demandes {
  dataDemandes: any[] = [];

  constructor(
    private data: DataService,
    private cdr: ChangeDetectorRef,
  ) {
    this.data.fetchDemandes().subscribe({
      next: (response) => {
        let result = JSON.parse(response);
        this.dataDemandes = result;

        this.cdr.detectChanges();
      },
      error: (err) => {
        switch (err.status) {
          case 401:
            console.log('Erreur 401 : Token manquant');
            break;
          case 403:
            console.log('Erreur 403 : Accès interdit');
            break;
        }
      },
    });
  }
}
