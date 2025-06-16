import { inject } from "@angular/core";
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from "@angular/router";
import { Auth } from "../app/services/auth";

export const  isAuthenticated: CanActivateFn = 
    (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
        const authService = inject(Auth);
        const router = inject(Router);


        if(authService.isLoggedIn()) {
            return true;
        } else {
           return router.navigateByUrl('/');
        }
}