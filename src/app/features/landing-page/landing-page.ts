import { Component, inject } from "@angular/core";
import { generateId } from "@shared/utils/merge-classes";
import { ZardCardComponent } from "@shared/components/card/card.component";
import { ZardButtonComponent } from "@shared/components/button/button.component";
import { ZardSelectComponent } from "@shared/components/select/select.component";
import { ZardSelectItemComponent } from "@shared/components/select/select-item.component";
import { ZardBadgeComponent } from "@shared/components/badge/badge.component";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { ZardInputDirective } from "@shared/components/input/input.directive";
import { SheetDemo } from "../sheet-demo/sheet-demo";
import { toast } from 'ngx-sonner';
import { ZardToastComponent } from "@shared/components/toast/toast.component";


@Component({
  selector: 'app-landing-page',
  imports: [
    ZardCardComponent,
    ZardButtonComponent,
    ZardSelectComponent,
    ZardSelectItemComponent,
    ZardBadgeComponent,
    ZardInputDirective,
    ZardToastComponent,
    ReactiveFormsModule,
    FormsModule,
    SheetDemo,
],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {

  selectedValue = 'apple';

  protected readonly idEmail = generateId('email');
  protected readonly idPassword = generateId('password');

  showToast() {
    toast('Event has been created', {
      description: 'Sunday, December 03, 2023 at 9:00 AM',
      action: {
        label: 'Undo',
        onClick: () => console.log('Undo'),
      },
    });
  }

}
