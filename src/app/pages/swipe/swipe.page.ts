import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  AfterViewInit,
} from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { Profile } from '../../models/profile.model';
import { ProfileService } from '../../services/profile.service';

type SwipeDirection = 'left' | 'right' | 'up';
type OverlayType = 'none' | 'right' | 'left' | 'up';

@Component({
  selector: 'app-swipe',
  templateUrl: './swipe.page.html',
  styleUrls: ['./swipe.page.scss'],
})
export class SwipePage implements OnInit, AfterViewInit {
  @ViewChild('swipeCard', { read: ElementRef }) swipeCardEl!: ElementRef<HTMLElement>;

  pendingProfiles: Profile[] = [];
  swipeIndex = 0;
  isAnimating = false;

  // Drag state
  private touchStartX = 0;
  private touchStartY = 0;
  private isDragging = false;
  private mouseDown = false;
  private mouseStartX = 0;
  private mouseStartY = 0;

  // Overlay state
  overlayVisible: OverlayType = 'none';

  // Bound mouse handlers (needed for cleanup)
  private boundMouseMove = this.onMouseMove.bind(this);
  private boundMouseUp = this.onMouseUp.bind(this);

  constructor(
    private profileService: ProfileService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  ionViewWillEnter() {
    this.swipeIndex = 0;
    this.pendingProfiles = this.profileService.getPending();
    this.overlayVisible = 'none';
  }

  ngAfterViewInit() {}

  get currentProfile(): Profile | null {
    return this.pendingProfiles[this.swipeIndex] ?? null;
  }

  get progressLabel(): string {
    if (!this.currentProfile) return '';
    return `${Math.min(this.swipeIndex + 1, this.pendingProfiles.length)} / ${this.pendingProfiles.length}`;
  }

  get isEmpty(): boolean {
    return !this.currentProfile;
  }

  formatSummary(p: Profile): string {
    return this.profileService.formatSummary(p);
  }

  openProfile() {
    if (this.currentProfile) {
      this.router.navigate(['/view-profile', this.currentProfile.id]);
    }
  }

  // ── Touch Handlers ───────────────────────────────────────
  onTouchStart(e: TouchEvent) {
    this.touchStartX = e.touches[0].clientX;
    this.touchStartY = e.touches[0].clientY;
    this.isDragging = true;
    this.setCardTransition('none');
  }

  onTouchMove(e: TouchEvent) {
    if (!this.isDragging || this.isAnimating) return;
    const dx = e.touches[0].clientX - this.touchStartX;
    const dy = e.touches[0].clientY - this.touchStartY;
    this.applyDrag(dx, dy);
  }

  onTouchEnd(e: TouchEvent) {
    if (!this.isDragging) return;
    this.isDragging = false;
    const dx = e.changedTouches[0].clientX - this.touchStartX;
    const dy = e.changedTouches[0].clientY - this.touchStartY;
    this.clearOverlays();
    this.handleSwipeEnd(dx, dy);
  }

  // ── Mouse Handlers ───────────────────────────────────────
  onMouseDown(e: MouseEvent) {
    if (this.isAnimating) return;
    this.mouseDown = true;
    this.mouseStartX = e.clientX;
    this.mouseStartY = e.clientY;
    this.setCardTransition('none');
    document.addEventListener('mousemove', this.boundMouseMove);
    document.addEventListener('mouseup', this.boundMouseUp);
  }

  private onMouseMove(e: MouseEvent) {
    if (!this.mouseDown || this.isAnimating) return;
    const dx = e.clientX - this.mouseStartX;
    const dy = e.clientY - this.mouseStartY;
    this.applyDrag(dx, dy);
  }

  private onMouseUp(e: MouseEvent) {
    if (!this.mouseDown) return;
    this.mouseDown = false;
    document.removeEventListener('mousemove', this.boundMouseMove);
    document.removeEventListener('mouseup', this.boundMouseUp);
    const dx = e.clientX - this.mouseStartX;
    const dy = e.clientY - this.mouseStartY;
    this.clearOverlays();
    this.handleSwipeEnd(dx, dy);
  }

  // ── Drag Logic ───────────────────────────────────────────
  private applyDrag(dx: number, dy: number) {
    const rot = dx * 0.07;
    this.setCardStyle(`translate(${dx}px, ${dy}px) rotate(${rot}deg)`);
    const isUpSwipe = Math.abs(dy) > Math.abs(dx) && dy < -30;
    if (isUpSwipe) {
      this.overlayVisible = 'up';
    } else if (dx > 40) {
      this.overlayVisible = 'right';
    } else if (dx < -40) {
      this.overlayVisible = 'left';
    } else {
      this.overlayVisible = 'none';
    }
  }

  private handleSwipeEnd(dx: number, dy: number) {
    const isUp = dy < -80 && Math.abs(dy) > Math.abs(dx);
    if (isUp) {
      this.animateCard('up', 'shortlisted', 'Shortlisted ☆', 'tertiary');
    } else if (dx > 80) {
      this.animateCard('right', 'interested', 'Interested ❤', 'success');
    } else if (dx < -80) {
      this.animateCard('left', 'not_interested', 'Not Interested ✕', 'warning');
    } else {
      this.snapBack();
    }
  }

  // ── Button Actions ───────────────────────────────────────
  doAction(action: 'interested' | 'not_interested' | 'shortlisted') {
    const map: Record<string, [SwipeDirection, string, string]> = {
      interested: ['right', 'Interested ❤', 'success'],
      not_interested: ['left', 'Not Interested ✕', 'warning'],
      shortlisted: ['up', 'Shortlisted ☆', 'tertiary'],
    };
    const [dir, msg, color] = map[action];
    this.animateCard(dir, action, msg, color);
  }

  private animateCard(dir: SwipeDirection, status: string, message: string, color: string) {
    if (this.isAnimating || !this.currentProfile) return;
    this.isAnimating = true;

    const transforms: Record<SwipeDirection, string> = {
      left: 'translate(-150%, 0) rotate(-25deg)',
      right: 'translate(150%, 0) rotate(25deg)',
      up: 'translate(0, -150%)',
    };

    this.setCardTransition('transform 0.4s cubic-bezier(0.22, 0.61, 0.36, 1)');
    this.setCardStyle(transforms[dir]);

    const profileId = this.currentProfile.id;
    this.profileService.updateStatus(profileId, status as any);
    this.showToast(message, color);

    setTimeout(() => {
      this.swipeIndex++;
      // Refresh pending list after status update
      this.pendingProfiles = this.profileService.getPending();
      if (this.swipeIndex >= this.pendingProfiles.length) {
        this.swipeIndex = 0;
        this.pendingProfiles = this.profileService.getPending();
      }
      this.resetCard();
      this.isAnimating = false;
      this.overlayVisible = 'none';
    }, 430);
  }

  private snapBack() {
    this.setCardTransition('transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1)');
    this.setCardStyle('');
    this.overlayVisible = 'none';
  }

  private resetCard() {
    this.setCardTransition('none');
    this.setCardStyle('');
  }

  private clearOverlays() {
    this.overlayVisible = 'none';
  }

  resetAll() {
    this.profileService.resetAll();
    this.swipeIndex = 0;
    this.pendingProfiles = this.profileService.getPending();
    this.overlayVisible = 'none';
  }

  goBack() {
    this.router.navigate(['/matches']);
  }

  // ── DOM helpers ──────────────────────────────────────────
  private setCardStyle(transform: string) {
    const el = this.swipeCardEl?.nativeElement;
    if (el) el.style.transform = transform;
  }

  private setCardTransition(transition: string) {
    const el = this.swipeCardEl?.nativeElement;
    if (el) el.style.transition = transition;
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
