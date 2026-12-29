// Dependencies
import { Component, OnInit } from '@angular/core';
import { AreasService } from '../areas.service';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-homepage',
  templateUrl: './homepage.component.html',
  styleUrls: ['./homepage.component.scss'],
  providers: [ AreasService, LiaisonsService ]
})

export class HomepageComponent implements OnInit {

  // Variables
  title = 'Harvard Accessibility Liaisons';
  areas = null;
  liaisons = null;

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
