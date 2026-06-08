export type ClinicType = 'dental' | 'lor' | 'uzi' | 'cosmetology';

export interface ClinicModule {
  id: string;
  name: string;
  type: ClinicType;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const CLINIC_MODULES: ClinicModule[] = [
  {
    id: 'dental',
    name: 'dental',
    type: 'dental',
    title: 'Stomatologiya',
    description: 'Tish va og‘iz bo‘shlig‘i kasalliklari',
    icon: '🦷',
    color: 'blue'
  },
  {
    id: 'lor',
    name: 'lor',
    type: 'lor',
    title: 'LOR',
    description: 'Quloq, burun, tomoq kasalliklari',
    icon: '👂',
    color: 'green'
  },
  {
    id: 'uzi',
    name: 'uzi',
    type: 'uzi',
    title: 'UZI',
    description: 'Ultratovush tekshiruvi',
    icon: '🔬',
    color: 'purple'
  },
  {
    id: 'cosmetology',
    name: 'cosmetology',
    type: 'cosmetology',
    title: 'Kosmetologiya',
    description: 'Estetik va tibbiy kosmetologiya',
    icon: '💄',
    color: 'pink'
  }
];

export interface WorkType {
  id: string;
  clinicType: ClinicType;
  name: string;
  description: string;
  price: number;
  duration: number; // minutes
  image?: string;
  video?: string;
  category: string;
  isActive: boolean;
}

export interface MediaFile {
  id: string;
  clinicType: ClinicType;
  patientId: string;
  sessionId?: string;
  workTypeId?: string;
  type: 'image' | 'video';
  url: string;
  title: string;
  description?: string;
  uploadedAt: Date;
  size: number;
}

export interface ClinicPatient {
  id: string;
  clinicType: ClinicType;
  firstName: string;
  lastName: string;
  age: number;
  phone?: string;
  email?: string;
  address?: string;
  diseaseType: string;
  notes?: string;
  appointmentDate?: string;
  createdAt: Date;
  updatedAt: Date;
  mediaFiles: MediaFile[];
}

export interface ClinicSession {
  id: string;
  clinicType: ClinicType;
  patientId: string;
  workTypeId?: string;
  startedAt: Date;
  endedAt?: Date;
  durationMinutes?: number;
  totalAmount?: number;
  ratePerMinute: number;
  paymentMethod?: string;
  paidAmount?: number;
  discountAmount?: number;
  finalAmount?: number;
  status: 'active' | 'completed' | 'cancelled';
  notes?: string;
  mediaFiles: MediaFile[];
}
