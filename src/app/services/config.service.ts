import { Injectable, signal } from '@angular/core';
import { invoke } from '@tauri-apps/api/core';
import { AppConfig, DEFAULT_CONFIG } from '../models/app-config.model';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  readonly config = signal<AppConfig>(DEFAULT_CONFIG);

  async load(): Promise<void> {
    try {
      const cfg = await invoke<AppConfig>('get_config');
      this.config.set(cfg);
      this.applyColours(cfg);
    } catch {
      // Running outside Tauri (browser dev) — defaults already set
      this.applyColours(DEFAULT_CONFIG);
    }
  }

  private applyColours(cfg: AppConfig): void {
    const root = document.documentElement.style;
    root.setProperty('--vms-topbar',        cfg.colours.topbar);
    root.setProperty('--vms-checkin-tile',  cfg.colours.checkInTile);
    root.setProperty('--vms-checkout-tile', cfg.colours.checkOutTile);
    root.setProperty('--vms-visitor-tile',  cfg.colours.visitorTile);
    root.setProperty('--vms-staff-tile',    cfg.colours.staffTile);
  }
}
