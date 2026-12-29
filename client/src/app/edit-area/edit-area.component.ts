// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { AreasService } from '../areas.service';

@Component({
  selector: 'app-edit-area',
  templateUrl: './edit-area.component.html',
  styleUrls: ['./edit-area.component.scss']
})
export class EditAreaComponent implements OnInit {
  // Variables
  title = 'Edit Area';
  area:any = {};

  constructor(private route: ActivatedRoute,
    private areasService:AreasService,
    private router: Router) { }

  ngOnInit(): void {
    this.getArea();
  }

    // Get Area
    getArea(): void{
      // Get URL param
      const param = this.route.snapshot.paramMap.get('area');
      // Get area based upon URL param
      this.area = this.areasService.getArea(param)
      .subscribe((area)=> {
        this.area = area[0];
      });
    }

  // Edit Area
  editArea(submission:any):void{
    const param = this.route.snapshot.paramMap.get('area');
    this.area.area = submission.liaisonArea;
    this.area.name = submission.liaisonAreaName;
    this.areasService.editArea(param, this.area)
    .subscribe(()=>{
      this.router.navigateByUrl('/areas');
    })
  }

}
