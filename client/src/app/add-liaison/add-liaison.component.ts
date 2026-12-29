// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-add-liaison',
  templateUrl: './add-liaison.component.html',
  styleUrls: ['./add-liaison.component.scss']
})
export class AddLiaisonComponent implements OnInit {
  // Variables
  title = 'Add Liaison';
  liaison:any = {};

  constructor(private liaisonsService:LiaisonsService,private router: Router) { }

  ngOnInit(): void {
  }

  // Add Liaison
  addLiaison():void{
    let formData = new FormData;
    formData.append('name', this.liaison.name);
    formData.append('area', this.liaison.area);
    formData.append('role', this.liaison.role);
    this.liaisonsService.addLiaison(formData)
    .subscribe((liaison)=>{
      this.router.navigateByUrl('/liaisons');
    })
  }
}
