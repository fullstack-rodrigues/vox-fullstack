import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { finalize } from "rxjs";
import { LoaderService } from "../components/loader/loader.service";

export const loadingInterceptor: HttpInterceptorFn = 
(req: HttpRequest<unknown>, next: HttpHandlerFn) => {
    const loaderService = inject(LoaderService);
    loaderService.loadingOn();

    return next(req)
    .pipe(
        finalize(() => {
            loaderService.loadingOff();
        })
    )
}