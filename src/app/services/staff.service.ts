import { Injectable, signal } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { StaffMember } from '../models/staff.model';

@Injectable({ providedIn: 'root' })
export class StaffService {
  readonly members = signal<StaffMember[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  async load(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const staff = await invoke<StaffMember[]>('get_staff');
      this.members.set(staff);
    } catch (err) {
      this.error.set(String(err));
    } finally {
      this.loading.set(false);
    }
  }
}
