import { Component, inject, AfterViewInit, ViewChild, ElementRef, output } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { MessageModule } from 'primeng/message';
import { VisitorService } from '../../../services/visitor.service';

@Component({
  selector: 'app-visitor-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    TextareaModule,
    MessageModule,
  ],
  templateUrl: './visitor-form.component.html',
  styleUrl: './visitor-form.component.scss',
})
export class VisitorFormComponent implements AfterViewInit {
  @ViewChild('firstNameInput') firstNameInput!: ElementRef<HTMLInputElement>;

  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly vs = inject(VisitorService);

  readonly back = output<void>();

  submitted = false;

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName:  ['', Validators.required],
    company:   [''],
    email:     ['', Validators.email],
    phone:     [''],
    purpose:   ['', Validators.required],
    notes:     [''],
  });

  ngAfterViewInit(): void {
    this.firstNameInput.nativeElement.focus();
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) return;
    const raw = this.form.getRawValue();
    this.vs.checkIn({
      type:        'visitor',
      firstName:   raw.firstName!,
      lastName:    raw.lastName!,
      company:     raw.company ?? '',
      email:       raw.email ?? '',
      phone:       raw.phone ?? '',
      hostName:    '',
      hostEmail:   '',
      hostDept:    '',
      purpose:     raw.purpose!,
      badgeNumber: '',
      notes:       raw.notes ?? '',
    });
    this.router.navigate(['/check-out']);
  }

  reset(): void {
    this.submitted = false;
    this.form.reset();
  }
}
