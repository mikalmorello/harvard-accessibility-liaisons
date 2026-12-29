// Dependencies
import { Component, OnInit } from '@angular/core';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-liaisons',
  templateUrl: './liaisons.component.html',
  styleUrls: ['./liaisons.component.scss'],
  providers: [ LiaisonsService ]
})

export class LiaisonsComponent implements OnInit {
  // Variables
  title = 'Liaisons';
  liaisons:any = null;

  // Get Liaison URL
  getLiaisonUrlPath(liaisonName){
    // Replace spaces with dashes for liaison URL
    let liaisonUrlPath = liaisonName.replace(/\s+/g, '-').toLowerCase();
    return liaisonUrlPath;
  }

  constructor(private liaisonsService:LiaisonsService) { 
  }

  ngOnInit(): void {
    // Get liaisons
    this.liaisons = this.liaisonsService.listLiaisons().subscribe((liaisons)=> {
      console.log(liaisons);
      this.liaisons = liaisons;
    });
  }
}
