import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import {FormsModule} from '@angular/forms';

import { AppComponent } from './app.component';
import { LiaisonsComponent } from './liaisons/liaisons.component';
import { AreasComponent } from './areas/areas.component';

import { RouterModule, Routes } from '@angular/router';
import { AreaComponent } from './area/area.component';
import { LiaisonComponent } from './liaison/liaison.component';
import { HomepageComponent } from './homepage/homepage.component';
import { AddAreaComponent } from './add-area/add-area.component';
import { AddLiaisonComponent } from './add-liaison/add-liaison.component';
import { EditAreaComponent } from './edit-area/edit-area.component';
import { EditLiaisonComponent } from './edit-liaison/edit-liaison.component';

const routes: Routes = [
  { path: '', component: HomepageComponent  , pathMatch: 'full',  data : {  
    title: 'Harvard Accessibility Liaisons'  
}},
  { path: 'areas', component: AreasComponent, data : {  
    title: 'Areas - Harvard Accessibility Liaisons'  
} },
{ path: 'areas/add', component: AddAreaComponent,  data : {  
  title: 'Add Area - Harvard Accessibility Liaisons'  
}  },
{ path: 'areas/:area/edit', component: EditAreaComponent,  data : {  
  title: 'Edit Area - Harvard Accessibility Liaisons'  
}  },
  { path: 'areas/:area', component: AreaComponent,  data : {  
    title: 'Area - Harvard Accessibility Liaisons'  
}  },
  { path: 'liaisons', component: LiaisonsComponent ,  data : {  
    title: 'Liaisons - Harvard Accessibility Liaisons'  
} },
{ path: 'liaisons/add', component: AddLiaisonComponent,  data : {  
  title: 'Add Liaison - Harvard Accessibility Liaisons'  
}  },
{ path: 'liaisons/:liaison/edit', component: EditLiaisonComponent,  data : {  
  title: 'Edit Liaison - Harvard Accessibility Liaisons'  
}  },
  { path: 'liaisons/:liaison', component: LiaisonComponent, 
  data : {  
    title: 'Liaison - Harvard Accessibility Liaisons'  
}  }
]

@NgModule({
  declarations: [
    AppComponent,
    LiaisonsComponent,
    AreasComponent,
    AreaComponent,
    LiaisonComponent,
    HomepageComponent,
    AddAreaComponent,
    AddLiaisonComponent,
    EditAreaComponent,
    EditLiaisonComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,
    RouterModule.forRoot(
      routes
    )
  ],
  providers: [Title],
  bootstrap: [AppComponent]
})
export class AppModule { }
