export type BookingStatus = 'pending' | 'scheduled' | 'completed' | 'cancelled';

export interface BookingRequest {
  id: string;
  firstName: string;
  lastName: string;
  phone: string;
  serviceIdx: number;
  preferredDoctorIdx: number | null;
  preferredBranchIdx: number;
  status: BookingStatus;
  scheduledDate: string | null;
  scheduledTime: string | null;
  assignedDoctorIdx: number | null;
  assignedBranchIdx: number;
  adminNote: string;
  createdAt: string;
}
