// Dependencies
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class AreasService {

  private apiUrl = environment.apiUrl;

  constructor(private http:HttpClient) { }

  // Get List of Areas
  listAreas(){
    return this.http.get(`${this.apiUrl}api/areas`);
  }
  
  // Get Area
  getArea(areaId){
    return this.http.get(`${this.apiUrl}api/areas/${areaId}`);
  }

  // Add Area
  addArea(area){
    return this.http.post(`${this.apiUrl}api/areas/`, area);
  }

  // Edit Area
  editArea(areaId, area){
    return this.http.put(`${this.apiUrl}api/areas/${areaId}`, area);
  }

  // Remove Area
  removeArea(areaId){
    return this.http.delete(`${this.apiUrl}api/areas/${areaId}`);
  }
}
