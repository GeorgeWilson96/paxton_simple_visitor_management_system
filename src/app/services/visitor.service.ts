import { Injectable, signal, computed } from '@angular/core';
import { Visitor, CheckInFormData } from '../models/visitor.model';
import { StaffMember } from '../models/staff.model';

const STORAGE_KEY = 'vms_visitors';

@Injectable({ providedIn: 'root' })
export class VisitorService {
  private readonly visitors = signal<Visitor[]>(this.loadFromStorage());

  readonly allVisitors = this.visitors.asReadonly();

  readonly checkedIn = computed(() =>
    this.visitors().filter(v => v.status === 'checked-in')
  );


  checkIn(data: CheckInFormData): Visitor {
    const visitor: Visitor = {
      id: crypto.randomUUID(),
      ...data,
      checkInTime: new Date().toISOString(),
      status: 'checked-in',
    };
    this.visitors.update(list => [visitor, ...list]);
    this.persist();
    return visitor;
  }

  checkInStaff(member: StaffMember): Visitor {
    const [firstName, ...rest] = member.name.split(' ');
    return this.checkIn({
      type:        'staff',
      firstName,
      lastName:    rest.join(' '),
      company:     member.department,
      email:       member.email,
      phone:       '',
      hostName:    '',
      hostEmail:   '',
      hostDept:    '',
      purpose:     'Staff',
      badgeNumber: member.id,
      notes:       '',
    });
  }

  checkOut(id: string): void {
    this.visitors.update(list =>
      list.map(v =>
        v.id === id
          ? { ...v, status: 'checked-out', checkOutTime: new Date().toISOString() }
          : v
      )
    );
    this.persist();
  }


  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.visitors()));
  }

  private loadFromStorage(): Visitor[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}
