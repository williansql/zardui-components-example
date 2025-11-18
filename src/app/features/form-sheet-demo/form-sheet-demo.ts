import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ZardInputDirective } from '@shared/components/input/input.directive';
import { iSheetData } from './iSheetData';
import { Z_MODAL_DATA } from '@shared/components/sheet/sheet.service';

@Component({
  selector: 'app-form-sheet-demo',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    ZardInputDirective
  ],
  templateUrl: './form-sheet-demo.html',
  styleUrl: './form-sheet-demo.css',
})
export class FormSheetDemo {

  private zData: iSheetData = inject(Z_MODAL_DATA);

  public form = new FormGroup({
    name: new FormControl('Matheus Ribeiro'),
    username: new FormControl('@ribeiromatheus.dev'),
  });

  constructor() {
    if (this.zData) this.form.patchValue(this.zData);
  }

}
