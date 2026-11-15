import { booleanAttribute, Component, computed, input } from "@angular/core";
import { MatIconModule } from "@angular/material/icon";
import { akIconLigature } from "./ak-icons";

@Component({
  selector: "button[akBtn]",
  standalone: true,
  imports: [MatIconModule],
  template: `
    @if (loading()) { <span class="ak-spinner ak-spinner-sm" aria-hidden="true"></span> }
    @if (icon()) { <mat-icon class="ak-icon">{{ resolvedIcon() }}</mat-icon> }
    <span class="ak-btn__label"><ng-content /></span>
  `,
  host: {
    class: "ak-btn",
    "[class.ak-btn-primary]": 'variant() === "primary"',
    "[class.ak-btn-secondary]": 'variant() === "secondary"',
    "[class.ak-btn-success]": 'variant() === "success"',
    "[class.ak-btn-danger]": 'variant() === "danger"',
    "[class.ak-btn-warning]": 'variant() === "warning"',
    "[class.ak-btn-outline]": 'variant() === "outline"',
    "[class.ak-btn-ghost]": 'variant() === "ghost"',
    "[class.ak-btn-link]": 'variant() === "link"',
    "[class.ak-btn-sm]": 'size() === "sm"',
    "[class.ak-btn-lg]": 'size() === "lg"',
    "[class.ak-btn-block]": "block()",
    "[class.ak-btn-icon]": "iconOnly()",
    "[class.ak-btn-loading]": "loading()",
    "[attr.type]": "type()",
    "[attr.disabled]": 'disabled() || loading() ? "" : null',
    "[attr.aria-busy]": 'loading() ? "true" : null'
  }
})
export class AkButtonComponent {
  readonly variant = input<"primary" | "secondary" | "success" | "danger" | "warning" | "outline" | "ghost" | "link">("primary");
  readonly size = input<"sm" | "md" | "lg">("md");
  readonly type = input<"button" | "submit" | "reset">("button");
  readonly icon = input<string | null>(null);
  readonly loading = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly block = input(false, { transform: booleanAttribute });
  readonly iconOnly = input(false, { transform: booleanAttribute });
  readonly resolvedIcon = computed(() => akIconLigature(this.icon()));
}
