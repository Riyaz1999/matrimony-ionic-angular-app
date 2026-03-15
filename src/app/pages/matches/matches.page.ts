import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Profile } from '../../models/profile.model';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-matches',
  templateUrl: './matches.page.html',
  styleUrls: ['./matches.page.scss'],
})
export class MatchesPage implements OnInit {
  pendingProfiles: Profile[] = [];

  constructor(
    private profileService: ProfileService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.loadProfiles();
  }

  loadProfiles() {
    this.pendingProfiles = this.profileService.getPending();
  }

  get pendingCount(): number {
    return this.pendingProfiles.length;
  }

  get newCount(): number {
    return Math.min(this.pendingProfiles.length, 5);
  }

  openProfile(profile: Profile) {
    this.router.navigate(['/view-profile', profile.id]);
  }

  async declineProfile(profile: Profile, event: Event) {
    event.stopPropagation();
    this.profileService.updateStatus(profile.id, 'not_interested');
    await this.showToast('Not Interested', 'warning');
    this.loadProfiles();
  }

  goToSwipe() {
    this.router.navigate(['/swipe']);
  }

  async resetAll() {
    this.profileService.resetAll();
    this.loadProfiles();
    await this.showToast('Profiles reset!', 'primary');
  }

  formatSummary(p: Profile): string {
    return this.profileService.formatSummary(p);
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({
      message,
      duration: 2000,
      color,
      position: 'top',
    });
    await toast.present();
  }
}
