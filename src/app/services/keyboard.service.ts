import { Injectable, signal } from '@angular/core';

export type KeyboardInput = HTMLInputElement | HTMLTextAreaElement;

@Injectable({ providedIn: 'root' })
export class KeyboardService {
  readonly visible = signal(false);
  activeInput: KeyboardInput | null = null;

  show(el: KeyboardInput): void {
    this.activeInput = el;
    this.visible.set(true);
  }

  hide(): void {
    this.visible.set(false);
    this.activeInput = null;
  }

  /** Called by the keyboard component when a key produces a new full-string value. */
  commit(newValue: string): void {
    const el = this.activeInput;
    if (!el) return;

    // Use the native setter so React/Angular change-detection fires correctly
    const proto = el instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(proto, 'value')?.set;
    setter?.call(el, newValue);
    el.dispatchEvent(new InputEvent('input', { bubbles: true }));
  }
}
