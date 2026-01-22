import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class DataService {
  constructor(private monClientHttp: HttpClient) {}

  fetchDemandes() {
    return this.monClientHttp.get('http://exercice-api.loc/ticketing.php', {
      headers: { Authorization: 'VBnAzKpOLlf5DZSNpNuXJmvg5' },
      responseType: 'text',
    });
  }

  fetchRegions() {
    return this.monClientHttp.get('https://geo.api.gouv.fr/regions');
  }

  fetchDepartements(codeRegion: string) {
    return this.monClientHttp.get(
      'https://geo.api.gouv.fr/regions/' + codeRegion + '/departements',
    );
  }

  fetchCommunes(codeDepartement: string) {
    return this.monClientHttp.get(
      'https://geo.api.gouv.fr/departements/' + codeDepartement + '/communes',
    );
  }

  envoyerFormulaire(formValues: FormData) {
    return this.monClientHttp.post('http://exercice-api.loc/ticketing.php', formValues, {
      headers: { Authorization: 'VBnAzKpOLlf5DZSNpNuXJmvg5' },
      responseType: 'text',
    });
  }
}
