import { Component, inject, signal, computed, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { VisitorService } from '../../services/visitor.service';
import { Visitor } from '../../models/visitor.model';

@Component({
  selector: 'app-check-out',
  standalone: true,
  imports: [DatePipe, FormsModule, ButtonModule, CardModule, InputTextModule, TagModule],
  templateUrl: './check-out.component.html',
  styleUrl: './check-out.component.scss',
})
export class CheckOutComponent implements AfterViewInit {
  @ViewChild('searchInput') searchInput!: ElementRef<HTMLInputElement>;

  readonly vs = inject(VisitorService);

  search = signal('');
  checkedOutId = signal<string | null>(null);

  ngAfterViewInit(): void {
    this.searchInput.nativeElement.focus();
  }

  filtered = computed(() => {
    const q = this.search().trim().toLowerCase();
    if (!q) return [];
    return this.vs.checkedIn().filter(v =>
      `${v.firstName} ${v.lastName} ${v.company} ${v.hostName} ${v.badgeNumber}`
        .toLowerCase()
        .includes(q)
    );
  });

  checkOut(v: Visitor): void {
    this.vs.checkOut(v.id);
    this.checkedOutId.set(v.id);
    setTimeout(() => this.checkedOutId.set(null), 3000);
  }
}
