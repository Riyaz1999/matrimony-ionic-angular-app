export type ProfileStatus = 'pending' | 'interested' | 'not_interested' | 'shortlisted';

export interface Profile {
  id: string;
  name: string;
  age: number;
  height: string;
  religion: string;
  caste: string;
  education: string;
  profession: string;
  city: string;
  state: string;
  country: string;
  star: string;
  verified: boolean;
  premiumNri: boolean;
  photoCount: number;
  status: ProfileStatus;
  about: string;
  photos: string[];
}
