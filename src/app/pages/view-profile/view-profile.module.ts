import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule, Routes } from '@angular/router';
import { ViewProfilePage } from './view-profile.page';

const routes: Routes = [{ path: '', component: ViewProfilePage }];

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule.forChild(routes)],
  declarations: [ViewProfilePage],
})
export class ViewProfilePageModule {}
