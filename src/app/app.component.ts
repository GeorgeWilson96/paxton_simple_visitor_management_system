import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { VirtualKeyboardComponent } from './components/virtual-keyboard/virtual-keyboard.component';
import { KeyboardService } from './services/keyboard.service';
import { ConfigService } from './services/config.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ToastModule, VirtualKeyboardComponent],
  providers: [MessageService],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  readonly ks = inject(KeyboardService);
  readonly cfg = inject(ConfigService);

  readonly navItems = [
    { label: 'Home',      icon: 'pi pi-home',      path: '/',           exact: true },
    { label: 'Check In',  icon: 'pi pi-user-plus', path: '/check-in',   exact: false },
    { label: 'Check Out', icon: 'pi pi-sign-out',  path: '/check-out',  exact: false },
  ];

  ngOnInit(): void {
    this.cfg.load();
  }
}
