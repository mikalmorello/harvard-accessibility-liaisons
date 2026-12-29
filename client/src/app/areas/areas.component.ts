// Dependencies
import { Component, OnInit } from '@angular/core';
import { AreasService } from '../areas.service';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-areas',
  templateUrl: './areas.component.html',
  styleUrls: ['./areas.component.scss'],
  providers: [ AreasService, LiaisonsService ]
})

export class AreasComponent implements OnInit {
  // Variables
  title = 'Liaison Areas';
  areas = null;
  liaisons = null;

  // Get count of liaisons based upon area
  getLiaisonCount(area){
    let count = this.liaisons.filter((liaison) => liaison.area === area.area).length;
    return count;
  }

  constructor(private areasService:AreasService, private liaisonsService:LiaisonsService) { 
  }

  ngOnInit(): void {
    // Get Areas
    this.areas = this.areasService.listAreas().subscribe((areas)=> {
      this.areas = areas;
    });
    // Get Liaisons
    this.liaisons = this.liaisonsService.listLiaisons().subscribe((liaisons)=> {
      this.liaisons = liaisons;
    });
  }
}
