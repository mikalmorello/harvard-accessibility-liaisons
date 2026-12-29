// Dependencies
import { Component, OnInit } from '@angular/core';
import {Router} from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { LiaisonsService } from '../liaisons.service';

@Component({
  selector: 'app-edit-liaison',
  templateUrl: './edit-liaison.component.html',
  styleUrls: ['./edit-liaison.component.scss']
})
export class EditLiaisonComponent implements OnInit {
  // Variables
  title = 'Liaison';
  liaison = null;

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

  // Edit Liaison
  editLiaison(submission:any):void{
    const param = this.route.snapshot.paramMap.get('liaison').replace(/\-+/g, " ");
    this.liaison.name = submission.liaisonName;
    this.liaison.role = submission.liaisonRole;
    this.liaison.area = submission.liaisonArea;
    this.liaisonsService.editLiaison(param, this.liaison)
    .subscribe(()=>{
      this.router.navigateByUrl('/liaisons');
    })
  }

}
