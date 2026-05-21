export type VisitorStatus = 'checked-in' | 'checked-out';
export type CheckInType = 'visitor' | 'staff';

export interface Visitor {
  id: string;
  type: CheckInType;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  hostName: string;
  hostEmail: string;
  hostDept: string;
  purpose: string;
  badgeNumber: string;
  checkInTime: string;   // ISO string
  checkOutTime?: string; // ISO string, set on checkout
  status: VisitorStatus;
  notes: string;
}

export interface CheckInFormData {
  type: CheckInType;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  hostName: string;
  hostEmail: string;
  hostDept: string;
  purpose: string;
  badgeNumber: string;
  notes: string;
}
