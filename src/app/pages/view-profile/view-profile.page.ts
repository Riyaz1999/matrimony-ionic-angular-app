import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Profile } from '../../models/profile.model';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-view-profile',
  templateUrl: './view-profile.page.html',
  styleUrls: ['./view-profile.page.scss'],
})
export class ViewProfilePage implements OnInit {
  profile: Profile | undefined;
  currentPhotoIdx = 0;
  heroTouchStartX = 0;

  detailItems: { label: string; value: string; icon: string }[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private profileService: ProfileService,
    private toastCtrl: ToastController
  ) { }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.profile = this.profileService.getById(id);
      this.buildDetailItems();
    }
  }

  private buildDetailItems() {
    if (!this.profile) return;
    const p = this.profile;
    this.detailItems = [
      { label: 'Age', value: `${p.age} Years`, icon: 'calendar-outline' },
      { label: 'Height', value: p.height, icon: 'resize-outline' },
      { label: 'Religion', value: p.religion, icon: 'business-outline' },
      { label: 'Caste', value: p.caste, icon: 'people-outline' },
      { label: 'Education', value: p.education, icon: 'school-outline' },
      { label: 'Profession', value: p.profession, icon: 'briefcase-outline' },
      { label: 'City', value: p.city, icon: 'location-outline' },
      { label: 'Star', value: p.star, icon: 'star-outline' },
    ];
  }

  get currentPhoto(): string {
    return this.profile?.photos[this.currentPhotoIdx] ?? '';
  }

  get photoCountLabel(): string {
    if (!this.profile) return '';
    return `${this.currentPhotoIdx + 1}/${this.profile.photos?.length}`;
  }

  get summary(): string {
    return this.profile ? this.profileService.formatSummary(this.profile) : '';
  }

  onHeroTouchStart(e: TouchEvent) {
    this.heroTouchStartX = e.touches[0].clientX;
  }

  onHeroTouchEnd(e: TouchEvent) {
    if (!this.profile) return;
    const dx = e.changedTouches[0].clientX - this.heroTouchStartX;
    if (dx < -40) {
      this.currentPhotoIdx = Math.min(this.currentPhotoIdx + 1, this.profile.photos.length - 1);
    } else if (dx > 40) {
      this.currentPhotoIdx = Math.max(this.currentPhotoIdx - 1, 0);
    }
  }

  setPhoto(idx: number) {
    this.currentPhotoIdx = idx;
  }

  async markInterested() {
    if (!this.profile) return;
    this.profileService.updateStatus(this.profile.id, 'interested');
    await this.showToast('Interested ❤', 'success');
    setTimeout(() => this.goBack(), 400);
  }

  async markNotInterested() {
    if (!this.profile) return;
    this.profileService.updateStatus(this.profile.id, 'not_interested');
    await this.showToast('Not Interested', 'warning');
    setTimeout(() => this.goBack(), 400);
  }

  goBack() {
    this.router.navigate(['/matches']);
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
