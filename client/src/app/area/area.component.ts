// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AreasService } from '../areas.service';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-area',
  templateUrl: './area.component.html',
  styleUrls: ['./area.component.scss'],
  providers: [ AreasService, LiaisonsService ]
})

export class AreaComponent implements OnInit {
  // Variables
  title = 'Area';
  area:any = null;
  liaisons:any = null;

  // Get count of liaisons based upon area
  getLiaisonCount(area){
    let count = this.liaisons.filter((liaison) => liaison.area === area.area).length;
    return count;
  }

  // Get list of liaisons based upon area
  getAreaLiaisons(area){
    let areaLiaisons = this.liaisons.filter((liaison) => liaison.area === area.area);
    return areaLiaisons;
  }

  // Get Liaison URL
  getLiaisonUrlPath(liaisonName){
    // Replace spaces with dashes for liaison URL
    let liaisonUrlPath = liaisonName.replace(/\s+/g, '-').toLowerCase();
    return liaisonUrlPath;
  }

  constructor(private route: ActivatedRoute, 
    private areasService:AreasService,
    private liaisonsService:LiaisonsService,
    private router: Router) { }

  ngOnInit(): void {
    this.getArea();
    // Get Liaisons
    this.liaisons = this.liaisonsService.listLiaisons().subscribe((liaisons)=> {
      console.log(liaisons);
      this.liaisons = liaisons;
    });
  }

  // Get Area
  getArea(): void{
    // Get URL param
    const param = this.route.snapshot.paramMap.get('area');
    // Get area based upon URL param
    this.area = this.areasService.getArea(param).subscribe((area)=> {
      this.area = area[0];
    });
  }

  // Remove Area
  removeArea():void{
    // Get URL param
    const param = this.route.snapshot.paramMap.get('area');
    // Get area based upon URL param
    this.area = this.areasService.removeArea(param).subscribe((area)=> {
      this.router.navigateByUrl('/areas');
    });
  } 


}
