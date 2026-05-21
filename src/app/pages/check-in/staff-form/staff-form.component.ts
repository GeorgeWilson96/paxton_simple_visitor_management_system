import { Component, inject, OnInit, output } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { VisitorService } from '../../../services/visitor.service';
import { StaffService } from '../../../services/staff.service';
import { StaffMember } from '../../../models/staff.model';

@Component({
  selector: 'app-staff-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    MessageModule,
    SelectModule,
    ProgressSpinnerModule,
  ],
  templateUrl: './staff-form.component.html',
  styleUrl: './staff-form.component.scss',
})
export class StaffFormComponent implements OnInit {
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly vs = inject(VisitorService);
  readonly staffService = inject(StaffService);

  readonly back = output<void>();

  submitted = false;

  form = this.fb.group({
    member: [null as StaffMember | null, Validators.required],
  });

  ngOnInit(): void {
    this.staffService.load();
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    this.vs.checkInStaff(this.form.getRawValue().member!);
    this.router.navigate(['/check-out']);
  }
}
