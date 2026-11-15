import { Component, computed, input } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { akIconLigature } from "./ak-icons";

@Component({
  selector: "ak-icon",
  standalone: true,
  imports: [MatIconModule],
  template: `<mat-icon class="ak-icon" [class.ak-icon-xs]="size() === 'xs'" [class.ak-icon-sm]="size() === 'sm'" [class.ak-icon-lg]="size() === 'lg'" [class.ak-icon-xl]="size() === 'xl'" aria-hidden="true">{{ resolved() }}</mat-icon>`,
  host: { class: "ak-inline-flex" }
})
export class AkIconComponent {
  readonly name = input.required<string>();
  readonly size = input<"xs" | "sm" | "md" | "lg" | "xl">("md");
  readonly resolved = computed(() => akIconLigature(this.name()));
}
