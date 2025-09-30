import { CanActivate, ExecutionContext } from '@nestjs/common';
import { Observable } from 'rxjs';

export class AdminGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();

    console.log('the user request', request.CurrentUser)

    if (!request.CurrentUser) {
      return false;
    }

    if (!request.CurrentUser.admin) {
      return false;
    }

    return true;
  }
}
