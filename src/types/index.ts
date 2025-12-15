export type UserRole = 'ADMIN' | 'DOCTOR' | 'RECEPTIONIST' | 'PATIENT';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface Doctor {
  id: string;
  name: string;
  email: string;
  specialization: string;
  departmentId: string;
  departmentName: string;
  phone: string;
  available: boolean;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  headDoctorId?: string;
  headDoctorName?: string;
}

export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  address: string;
  bloodGroup?: string;
  emergencyContact?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  departmentName: string;
  date: string;
  time: string;
  status: 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  reason: string;
  notes?: string;
}

export interface Bill {
  id: string;
  patientId: string;
  patientName: string;
  appointmentId?: string;
  amount: number;
  status: 'PENDING' | 'PAID' | 'CANCELLED';
  items: BillItem[];
  createdAt: string;
  paidAt?: string;
}

export interface BillItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface ApiError {
  message: string;
  status: number;
}
