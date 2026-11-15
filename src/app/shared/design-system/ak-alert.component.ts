import { Component, input } from "@angular/core";

@Component({
  selector: "ak-alert",
  standalone: true,
  template: `<div class="ak-alert" [class]="'ak-alert ak-alert-' + tone()" role="alert"><ng-content /></div>`
})
export class AkAlertComponent {
  readonly tone = input<"primary" | "success" | "danger" | "warning">("danger");
}
