import { Injectable } from '@angular/core';
import { Profile, ProfileStatus } from '../models/profile.model';

const STORAGE_KEY = 'matrimony_profiles_v2';

const DEFAULT_PROFILES: Profile[] = [
  {
    id: 'M9837832', name: 'Nithya Kalyani', age: 27, height: '5 ft 2 in',
    religion: 'Hindu', caste: 'Chettiyar', education: 'MBBS', profession: 'Doctor',
    city: 'Chennai', state: 'Tamil Nadu', country: 'India', star: 'Rohini',
    verified: true, premiumNri: false, photoCount: 25, status: 'pending',
    about: 'A dedicated doctor who loves music, travel and cooking. Looking for a kind and understanding life partner.',
    photos: [
      'assets/profiles/priyanka.jpg',
      'assets/profiles/anjali.jpg',
      'assets/profiles/divya.jpg',
    ]
  },
  {
    id: 'M9837833', name: 'Aiswarya', age: 26, height: '5 ft 4 in',
    religion: 'Hindu', caste: 'Iyer', education: 'BE', profession: 'Software Engineer',
    city: 'Chennai', state: 'Tamil Nadu', country: 'India', star: 'Bharani',
    verified: true, premiumNri: true, photoCount: 18, status: 'pending',
    about: 'Software engineer by day, artist by night. Passionate about technology and the arts.',
    photos: [
      'assets/profiles/aiswarya.jpg',
      'assets/profiles/divya.jpg',
      'assets/profiles/kavya.jpg',
    ]
  },
  {
    id: 'M9837834', name: 'Pragati', age: 27, height: '5 ft 5 in',
    religion: 'Hindu', caste: 'Kayastha', education: 'MBBS', profession: 'Doctor',
    city: 'Chennai', state: 'Tamil Nadu', country: 'India', star: 'Poosam',
    verified: true, premiumNri: true, photoCount: 15, status: 'pending',
    about: 'Passionate about healthcare and helping people. Love reading, yoga and trekking.',
    photos: [
      'assets/profiles/sneha.jpg',
      'assets/profiles/roshni.jpg',
      'assets/profiles/meera.jpg',
    ]
  },
  {
    id: 'M9837835', name: 'Divya', age: 25, height: '5 ft 3 in',
    religion: 'Hindu', caste: 'Brahmin', education: 'BE', profession: 'Software Engineer',
    city: 'Bangalore', state: 'Karnataka', country: 'India', star: 'Avittam',
    verified: true, premiumNri: false, photoCount: 12, status: 'pending',
    about: 'Tech enthusiast and foodie. Looking for someone who values family and has a good sense of humor.',
    photos: [
      'assets/profiles/divya.jpg',
      'assets/profiles/kavya.jpg',
      'assets/profiles/anjali.jpg',
    ]
  },
  {
    id: 'M9837836', name: 'Kavitha', age: 28, height: '5 ft 1 in',
    religion: 'Hindu', caste: 'Mudaliar', education: 'MBA', profession: 'Business Analyst',
    city: 'Coimbatore', state: 'Tamil Nadu', country: 'India', star: 'Mrigasira',
    verified: false, premiumNri: false, photoCount: 10, status: 'pending',
    about: 'Business analyst with a passion for cooking and classical dance. Family-oriented.',
    photos: [
      'assets/profiles/roshni.jpg',
      'assets/profiles/aiswarya.jpg',
      'assets/profiles/sneha.jpg',
    ]
  },
  {
    id: 'M9837837', name: 'Meena', age: 26, height: '5 ft 2 in',
    religion: 'Hindu', caste: 'Iyengar', education: 'MCA', profession: 'Software Developer',
    city: 'Chennai', state: 'Tamil Nadu', country: 'India', star: 'Thiruvathirai',
    verified: true, premiumNri: true, photoCount: 20, status: 'pending',
    about: 'Developer with creative flair. Love music, movies and spending time with family.',
    photos: [
      'assets/profiles/meera.jpg',
      'assets/profiles/priyanka.jpg',
      'assets/profiles/kavya.jpg',
    ]
  }
];

@Injectable({ providedIn: 'root' })
export class ProfileService {

  getProfiles(): Profile[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_PROFILES));
      return JSON.parse(JSON.stringify(DEFAULT_PROFILES));
    }
    return JSON.parse(data);
  }

  saveProfiles(profiles: Profile[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  }

  getPending(): Profile[] {
    return this.getProfiles().filter(p => p.status === 'pending');
  }

  getById(id: string): Profile | undefined {
    return this.getProfiles().find(p => p.id === id);
  }

  updateStatus(id: string, status: ProfileStatus): void {
    const profiles = this.getProfiles();
    const idx = profiles.findIndex(p => p.id === id);
    if (idx !== -1) {
      profiles[idx].status = status;
      this.saveProfiles(profiles);
    }
  }

  resetAll(): void {
    const profiles = this.getProfiles().map(p => ({ ...p, status: 'pending' as ProfileStatus }));
    this.saveProfiles(profiles);
  }

  formatSummary(p: Profile): string {
    return `${p.age} Yrs, ${p.height}, ${p.religion}, ${p.caste}, ${p.education}, ${p.profession}, ${p.city}, ${p.state}, ${p.country}.`;
  }
}
