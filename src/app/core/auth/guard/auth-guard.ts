import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {

  // check token lonig ---> profile  ----> navigate loing  

  const router = inject(Router) ; 

  if (localStorage.getItem('socialToken')) {
    
    return true;

  }

  else {

     // navigate loing 
    
    return router.parseUrl('/login');
  }


};
