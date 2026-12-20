import { Component, Input, forwardRef, signal, ElementRef, viewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-text-field',
  templateUrl: './text-field.component.html',
  styleUrl: './text-field.component.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextFieldComponent),
      multi: true,
    },
  ],
})
export class TextFieldComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() type = 'text';
  box = viewChild<ElementRef<HTMLInputElement>>('box');
  value = signal('');
  disabled = signal(false);


  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};


  writeValue(value: string | null): void {
    this.value.set(value ?? '');
  }

 
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

onInput(raw: string): void {
  this.value.set(raw);
  if (this.type === 'number') {
    this.onChange((raw === '' ? null : Number(raw)) as any);
  } else {
    this.onChange(raw);
  }
}

  onBlur(): void {
    this.onTouched();
  }

  focus(): void {
    this.box()?.nativeElement.focus();
  }
}