// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-liaison',
  templateUrl: './liaison.component.html',
  styleUrls: ['./liaison.component.scss']
})

export class LiaisonComponent implements OnInit {
  // Variables
  title = 'Liaison';
  liaison = null;

  // Get Liaison URL
  getLiaisonUrlPath(liaisonName){
    // Replace spaces with dashes for liaison URL
    let liaisonUrlPath = liaisonName.replace(/\s+/g, '-').toLowerCase();
    return liaisonUrlPath;
  }

  constructor(private route: ActivatedRoute,
    private liaisonsService:LiaisonsService,
    private router: Router) { }

  ngOnInit(): void {
    this.getLiaison();
  }

  // Get liaisons
  getLiaison(): void{
    // Get URL param
    const param = this.route.snapshot.paramMap.get('liaison');
    // Get Liaison
    this.liaison = this.liaisonsService.getLiaison(param).subscribe((liaison)=> {
      this.liaison = liaison[0];
    });
  }

  // Remove Liaison
  removeLiaison():void{
    // Get URL param
    const param = this.route.snapshot.paramMap.get('liaison');
    // Get area based upon URL param
    this.liaison = this.liaisonsService.removeLiaison(param).subscribe((liaison)=> {
      this.router.navigateByUrl('/liaisons');
    });
  } 
}
