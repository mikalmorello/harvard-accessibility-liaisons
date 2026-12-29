// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { AreasService } from '../areas.service';

@Component({
  selector: 'app-add-area',
  templateUrl: './add-area.component.html',
  styleUrls: ['./add-area.component.scss']
})
export class AddAreaComponent implements OnInit {
  // Variables
  title = 'Add Area';
  area:any = {};

  constructor(private areasService:AreasService,private router: Router) { }

  ngOnInit(): void {
  }

  // Add Area
  addArea():void{
    let formData = new FormData;
    formData.append('area', this.area.area.toLowerCase());
    formData.append('name', this.area.name);
    this.areasService.addArea(formData)
    .subscribe((area)=>{
      this.router.navigateByUrl('/areas');
    })
  }

}
