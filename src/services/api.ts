import api from '@/lib/axios';
import { 
  Doctor, 
  Department, 
  Patient, 
  Appointment, 
  Bill,
  AuthResponse 
} from '@/types';

// Auth API
export const authApi = {
  login: (email: string, password: string) => 
    api.post<AuthResponse>('/auth/login', { email, password }),
  register: (data: { name: string; email: string; password: string; role: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  me: () => api.get<{ user: AuthResponse['user'] }>('/auth/me'),
};

// Doctors API
export const doctorsApi = {
  getAll: () => api.get<Doctor[]>('/doctors'),
  getById: (id: string) => api.get<Doctor>(`/doctors/${id}`),
  create: (data: Omit<Doctor, 'id'>) => api.post<Doctor>('/doctors', data),
  update: (id: string, data: Partial<Doctor>) => api.put<Doctor>(`/doctors/${id}`, data),
  delete: (id: string) => api.delete(`/doctors/${id}`),
};

// Departments API
export const departmentsApi = {
  getAll: () => api.get<Department[]>('/departments'),
  getById: (id: string) => api.get<Department>(`/departments/${id}`),
  create: (data: Omit<Department, 'id'>) => api.post<Department>('/departments', data),
  update: (id: string, data: Partial<Department>) => api.put<Department>(`/departments/${id}`, data),
  delete: (id: string) => api.delete(`/departments/${id}`),
};

// Patients API
export const patientsApi = {
  getAll: () => api.get<Patient[]>('/patients'),
  getById: (id: string) => api.get<Patient>(`/patients/${id}`),
  create: (data: Omit<Patient, 'id'>) => api.post<Patient>('/patients', data),
  update: (id: string, data: Partial<Patient>) => api.put<Patient>(`/patients/${id}`, data),
  delete: (id: string) => api.delete(`/patients/${id}`),
};

// Appointments API
export const appointmentsApi = {
  getAll: () => api.get<Appointment[]>('/appointments'),
  getByDoctor: (doctorId: string) => api.get<Appointment[]>(`/appointments/doctor/${doctorId}`),
  getByPatient: (patientId: string) => api.get<Appointment[]>(`/appointments/patient/${patientId}`),
  getById: (id: string) => api.get<Appointment>(`/appointments/${id}`),
  create: (data: Omit<Appointment, 'id'>) => api.post<Appointment>('/appointments', data),
  update: (id: string, data: Partial<Appointment>) => api.put<Appointment>(`/appointments/${id}`, data),
  updateStatus: (id: string, status: Appointment['status']) => 
    api.patch<Appointment>(`/appointments/${id}/status`, { status }),
  delete: (id: string) => api.delete(`/appointments/${id}`),
};

// Bills API
export const billsApi = {
  getAll: () => api.get<Bill[]>('/bills'),
  getByPatient: (patientId: string) => api.get<Bill[]>(`/bills/patient/${patientId}`),
  getById: (id: string) => api.get<Bill>(`/bills/${id}`),
  create: (data: Omit<Bill, 'id' | 'createdAt'>) => api.post<Bill>('/bills', data),
  update: (id: string, data: Partial<Bill>) => api.put<Bill>(`/bills/${id}`, data),
  markAsPaid: (id: string) => api.patch<Bill>(`/bills/${id}/pay`),
  delete: (id: string) => api.delete(`/bills/${id}`),
};
