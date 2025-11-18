import { Component, inject } from '@angular/core';
import { ZardSheetService } from '@shared/components/sheet/sheet.service';
import { FormSheetDemo } from '../form-sheet-demo/form-sheet-demo';
import { iSheetData } from '../form-sheet-demo/iSheetData';
import { ZardButtonComponent } from '@shared/components/button/button.component';
import { ZardSheetModule } from '@shared/components/sheet/sheet.module';

@Component({
  selector: 'app-sheet-demo',
  imports: [
    ZardButtonComponent,
    ZardSheetModule
  ],
  templateUrl: './sheet-demo.html',
  styleUrl: './sheet-demo.css',
})
export class SheetDemo {

  private sheetService = inject(ZardSheetService);

  openSheet() {
    this.sheetService.create({
      zTitle: 'Edit profile',
      zDescription: `Make changes to your profile here. Click save when you're done.`,
      zContent: FormSheetDemo,
      zData: {
        name: 'Matheus Ribeiro',
        username: '@ribeiromatheus.dev',
      } as iSheetData,
      zOkText: 'Save changes',
      zOnOk: instance => {
        console.log('Form submitted:', instance.form.value);
      },
    });
  }

}
