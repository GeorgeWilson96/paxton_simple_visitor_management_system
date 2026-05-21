import { Component, signal } from '@angular/core';
import { VisitorFormComponent } from './visitor-form/visitor-form.component';
import { StaffFormComponent } from './staff-form/staff-form.component';

type Mode = null | 'visitor' | 'staff';

@Component({
  selector: 'app-check-in',
  standalone: true,
  imports: [VisitorFormComponent, StaffFormComponent],
  templateUrl: './check-in.component.html',
  styleUrl: './check-in.component.scss',
})
export class CheckInComponent {
  mode = signal<Mode>(null);

  selectMode(m: 'visitor' | 'staff'): void {
    this.mode.set(m);
  }

  back(): void {
    this.mode.set(null);
  }
}
