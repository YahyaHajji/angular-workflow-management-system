import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { UserRole } from '../../models/user.model';
import { AuthService } from '../../core/services/auth.service';

@Directive({ selector: '[appHasRole]', standalone: true })
export class HasRoleDirective {
  private readonly template = inject(TemplateRef<unknown>);
  private readonly view = inject(ViewContainerRef);
  private readonly auth = inject(AuthService);

  // [CONCEPT: Custom structural directive] Renders content only when the current user has an allowed role.
  @Input() set appHasRole(roles: UserRole[]) {
    this.view.clear();
    const role = this.auth.currentUser()?.role;
    if (role && roles.includes(role)) {
      this.view.createEmbeddedView(this.template);
    }
  }
}
