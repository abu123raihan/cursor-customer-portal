import { Component, input } from "@angular/core";

@Component({
  selector: "ak-page-header",
  standalone: true,
  host: { class: "ak-block" },
  template: `
    <header class="ak-page-header">
      <div>
        @if (breadcrumb()) { <p class="ak-page-header__crumb">{{ breadcrumb() }}</p> }
        <h1 class="ak-page-header__title">{{ title() }}</h1>
        @if (description()) { <p class="ak-page-header__description">{{ description() }}</p> }
      </div>
      <div class="ak-page-header__actions"><ng-content /></div>
    </header>
  `
})
export class AkPageHeaderComponent {
  readonly title = input.required<string>();
  readonly description = input("");
  readonly breadcrumb = input("");
}
