import { AuthService } from './../../core/auth/services/auth.service';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { AuthLeftSideComponent } from '../../shared/ui/auth-left-side/auth-left-side.component';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Subscription } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [AuthLeftSideComponent, RouterLink, ReactiveFormsModule, RouterLinkActive],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly fb = inject(FormBuilder);


  loginForm : FormGroup = this.fb.group({
    email : ['', [Validators.required, Validators.email, Validators.minLength(3)]],
    password: ['', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/),]],
  });


  // loginForm : FormGroup = new FormGroup({

  //     email : new FormControl("", [Validators.required, Validators.email] ),

  //     password : new FormControl("", 
  //       [Validators.required, 
  //       Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/) 
  //     ]),
  // });



    msgError: string = "";
    loading: boolean = false;
    
    loginSubscribe:Subscription = new Subscription();

    submitForm(): void{
    
    if (this.loginForm.valid) {

      this.loading = true;

      this.loginSubscribe.unsubscribe();

        this.loginSubscribe =   this.authService.singIn(this.loginForm.value).subscribe({
          next:(res) => {
            
            if (res.success) {
              console.log(res);

              // Save Token Local User
              localStorage.setItem('socialToken', res.data.token);
              localStorage.setItem('socialUser', JSON.stringify(res.data.user));

              // navigate profile
              this.router.navigate(['/profile']);
            }
          },
          error:(err:HttpErrorResponse) => {
            // console.log(err);
            // show error
          this.msgError =  err.error.message;
          this.loading = false
          this.cdr.detectChanges();
          },
          complete:()=> {
            this.loading = false;
            this.cdr.detectChanges();
          }
        });
    }
    else{
      this.loginForm.markAllAsTouched();
    }

  }

}
