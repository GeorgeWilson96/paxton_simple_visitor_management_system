import {
  Component,
  inject,
  AfterViewInit,
  OnDestroy,
  HostListener,
  ViewChild,
  ElementRef,
} from '@angular/core';
import Keyboard from 'simple-keyboard';
import { KeyboardService, KeyboardInput } from '../../services/keyboard.service';

const TEXT_INPUTS = new Set(['text', 'email', 'tel', 'search', 'url', 'password']);

function isTextInput(el: EventTarget | null): el is KeyboardInput {
  if (el instanceof HTMLTextAreaElement) return true;
  if (el instanceof HTMLInputElement) return TEXT_INPUTS.has(el.type);
  return false;
}

@Component({
  selector: 'app-virtual-keyboard',
  standalone: true,
  templateUrl: './virtual-keyboard.component.html',
  styleUrl: './virtual-keyboard.component.scss',
})
export class VirtualKeyboardComponent implements AfterViewInit, OnDestroy {
  readonly ks = inject(KeyboardService);
  @ViewChild('keyboardMount')
  keyboardMount?: ElementRef<HTMLDivElement>;
  private keyboard!: Keyboard;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;

  @HostListener('document:focusin', ['$event'])
  onFocusIn(e: FocusEvent): void {
    if (!isTextInput(e.target)) return;
    if (this.hideTimer) { clearTimeout(this.hideTimer); this.hideTimer = null; }
    const el = e.target as KeyboardInput;
    this.ks.show(el);
    // Sync keyboard buffer with the current field value
    this.keyboard?.setInput(el.value);
    this.keyboard?.setCaretPosition(el.value.length);
  }

  @HostListener('document:focusout', ['$event'])
  onFocusOut(e: FocusEvent): void {
    if (!isTextInput(e.target)) return;
    // Short delay so clicking a keyboard key doesn't prematurely hide
    this.hideTimer = setTimeout(() => {
      if (!isTextInput(document.activeElement)) {
        this.ks.hide();
      }
    }, 150);
  }

  ngAfterViewInit(): void {
    this.keyboard = new Keyboard(this.keyboardMount?.nativeElement, { 
      onChange: (input) => this.ks.commit(input),
      onKeyPress: (btn) => this.handleSpecial(btn),
      theme: 'hg-theme-default hg-layout-default vms-keyboard',
      layout: {
        default: [
          '1 2 3 4 5 6 7 8 9 0 {bksp}',
          'q w e r t y u i o p',
          'a s d f g h j k l',
          '{shift} z x c v b n m {next}',
          '@ . {space} {close}',
        ],
        shift: [
          '! £ $ % ^ & * ( ) - {bksp}',
          'Q W E R T Y U I O P',
          'A S D F G H J K L',
          '{shift} Z X C V B N M {next}',
          '@ . {space} {close}',
        ],
      },
      display: {
        '{bksp}':  '⌫',
        '{shift}': '⇧',
        '{space}': 'Space',
        '{next}':  'Next →',
        '{close}': '✕',
      },
      buttonTheme: [
        { class: 'key-action',  buttons: '{bksp} {shift}' },
        { class: 'key-space',   buttons: '{space}' },
        { class: 'key-tab',     buttons: '{next}' },
        { class: 'key-close',   buttons: '{close}' },
      ],
    });
  }

  private handleSpecial(btn: string): void {
    if (btn === '{shift}') {
      const current = this.keyboard.options.layoutName ?? 'default';
      this.keyboard.setOptions({ layoutName: current === 'default' ? 'shift' : 'default' });
      return;
    }
    if (btn === '{next}') {
      this.focusNext();
      return;
    }
    if (btn === '{close}') {
      this.ks.activeInput?.blur();
      this.ks.hide();
      return;
    }
    // Reset to lowercase after a shifted character is typed
    if (!btn.startsWith('{') && this.keyboard.options.layoutName === 'shift') {
      this.keyboard.setOptions({ layoutName: 'default' });
    }
  }

  private focusNext(): void {
    const current = this.ks.activeInput;
    if (!current) return;
    const focusable = Array.from(document.querySelectorAll<HTMLElement>(
      'input:not([disabled]), textarea:not([disabled]), select:not([disabled]), button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter(el => el.offsetParent !== null);
    const idx = focusable.indexOf(current);
    const next = focusable[idx + 1];
    if (next) next.focus();
  }

  ngOnDestroy(): void {
    if (this.hideTimer) clearTimeout(this.hideTimer);
    this.keyboard?.destroy();
  }
}
