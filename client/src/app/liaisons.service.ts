// Dependencies
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class LiaisonsService {

  private apiUrl = environment.apiUrl;

  constructor(private http:HttpClient) { }

  // Get List of Liaisons
  listLiaisons(){
    return this.http.get(`${this.apiUrl}api/liaisons`);
  }

  // Get Liaison
  getLiaison(liaisonName){
    return this.http.get(`${this.apiUrl}api/liaisons/${liaisonName.toLowerCase()}`);
  }

  // Add Liaison
  addLiaison(liaison){
    return this.http.post(`${this.apiUrl}api/liaisons/`, liaison);
  }

  // Edit Liaison
  editLiaison(liaisonName, liaison){
    return this.http.put(`${this.apiUrl}api/liaisons/${liaisonName}`, liaison);
  }

  // Remove Liaison
  removeLiaison(liaisonName){
    return this.http.delete(`${this.apiUrl}api/liaisons/${liaisonName}`);
  }
}
