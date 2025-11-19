import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ZardFormFieldComponent, ZardFormControlComponent, ZardFormMessageComponent } from "@shared/components/form/form.component";
import { FormData } from './form-data.interface';
import { ZardSelectItemComponent } from "@shared/components/select/select-item.component";
import { ZardButtonComponent } from '@shared/components/button/button.component';
import { ZardInputDirective } from '@shared/components/input/input.directive';
import { ZardCheckboxComponent } from '@shared/components/checkbox/checkbox.component';
import { ZardSelectComponent } from '@shared/components/select/select.component';
import { ZardFormModule } from '@shared/components/form/form.module';
import { NgxMaskDirective } from 'ngx-mask';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cadastro-servidor',
  imports: [
    ZardFormFieldComponent,
    ZardFormControlComponent,
    ZardFormMessageComponent,
    ReactiveFormsModule,
    FormsModule,
    ZardSelectItemComponent,
    ReactiveFormsModule,
    ZardButtonComponent,
    ZardInputDirective,
    ZardCheckboxComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    ZardFormModule,
    NgxMaskDirective,
    CommonModule

],
  templateUrl: './cadastro-servidor.html',
  styleUrl: './cadastro-servidor.css',
})
export class CadastroServidor {

  private readonly fb = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  readonly showSuccess = signal(false);
  readonly isSubmitting = signal(false);

  readonly countries = [
    { value: 'LA', label: 'Logo Ali' },
    { value: 'CB', label: 'Caba de Pea' },
    { value: 'SMP', label: 'Simbora Meu Povo' },
    { value: 'TN', label: 'Tiquim de Nada' },
    { value: 'ODB', label: 'Omi Dexe de Bestera' },
    { value: 'VE', label: 'Vate Embora' },
    { value: 'CP', label: 'Caxa Prégo' },
    { value: 'DA', label: 'Dexe de Arrumação' },
  ] as const;

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    country: ['', Validators.required],
    company: [''],
    message: ['', Validators.maxLength(500)],
    newsletter: [false],
    terms: [false, Validators.requiredTrue],
  });

  readonly messageLength = signal(0);

  constructor() {
    // Track message length
    this.form.controls.message.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value:any) => {
      this.messageLength.set(value?.length ?? 0);
    });
  }

  isFieldInvalid(fieldName: keyof FormData): boolean {
    const field = this.form.get(fieldName);
    return !!(field?.invalid && (field?.dirty || field?.touched));
  }

  getEmailError(): string {
    const email = this.form.get('email');
    if (email?.hasError('required')) {
      return 'Email is required';
    }
    if (email?.hasError('email')) {
      return 'Por favor insira um email válido!';
    }
    return '';
  }

  async handleSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    await this.simulateApiCall();

    this.isSubmitting.set(false);
    this.showSuccess.set(true);

    console.log('Form submitted:', this.form.getRawValue());

    setTimeout(() => {
      this.showSuccess.set(false);
    }, 5000);
  }

  resetForm(): void {
    this.form.reset();
    this.showSuccess.set(false);
    this.messageLength.set(0);
  }

  private simulateApiCall(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 1000));
  }

}
