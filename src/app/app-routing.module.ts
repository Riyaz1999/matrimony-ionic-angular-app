import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'matches', pathMatch: 'full' },
  {
    path: 'matches',
    loadChildren: () => import('./pages/matches/matches.module').then(m => m.MatchesPageModule)
  },
  {
    path: 'view-profile/:id',
    loadChildren: () => import('./pages/view-profile/view-profile.module').then(m => m.ViewProfilePageModule)
  },
  {
    path: 'swipe',
    loadChildren: () => import('./pages/swipe/swipe.module').then(m => m.SwipePageModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
