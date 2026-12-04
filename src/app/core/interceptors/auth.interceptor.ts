import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { RestService } from 'src/app/services/rest.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private _rest: RestService) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = this._rest.getToken();

    if (token) {

      const clonedRequest = request.clone({

        setHeaders: {
          'x-access-token': token
        }

      });

      return next.handle(clonedRequest);

    }

    return next.handle(request);
  }
}
