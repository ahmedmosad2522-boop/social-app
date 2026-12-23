import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthLeftSideComponent } from '../../shared/ui/auth-left-side/auth-left-side.component';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth/services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { email } from '@angular/forms/signals';


@Component({
  selector: 'app-register',
  imports: [RouterLink, RouterLinkActive, AuthLeftSideComponent, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {

  private readonly authService = inject(AuthService);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  registerForm : FormGroup = this.fb.group({

    // name : new FormControl("", [Validators.required, Validators.minLength(3)] ),
    name : ['', [Validators.required, Validators.minLength(3)]],
    username : [''],
    // email : new FormControl("", [Validators.required, Validators.email] ),
    email : ['', [Validators.required, Validators.email]],

    // dateOfBirth : new FormControl("", [Validators.required] ),
    dateOfBirth : ['', [Validators.required]],

    // gender : new FormControl("", [Validators.required] ),
    gender : ['', [Validators.required]],

    // password : new FormControl("", [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/) ]),
    password : ['', [Validators.required, Validators.pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/) ]],

    // rePassword : new FormControl("", Validators.required),
    rePassword : ['', Validators.required ],
    
  } , {validators:[this.confirmPassword]} );


  msgError: string = "";
  isloading = signal(false);

  registerSubscribe:Subscription = new Subscription();

  confirmPassword(group:AbstractControl) {

    const password = group.get('password')?.value;
    const rePassword = group.get('rePassword')?.value;

    if (rePassword !== password && rePassword !== "") {

      group.get('rePassword')?.setErrors({mismatch:true});

      return {mismatch: true};

    }
    return null;
  }



  submitForm(): void{
    
    if (this.registerForm.valid) {

      this.isloading.set(true);

      this.registerSubscribe.unsubscribe();

        this.registerSubscribe =   this.authService.singUp(this.registerForm.value).subscribe({
          next:(res) => {
            
            if (res.success) {
              console.log(res);

              // navigate login
              this.router.navigate(['/login']);
            }
          },
          error:(err:HttpErrorResponse) => {
            // console.log(err);
            // show error
          this.msgError =  err.error.message;
          this.isloading.set(false);
          this.cdr.detectChanges();
          },
          complete:()=> {
            this.isloading.set(false);
            this.cdr.detectChanges();
          }
        });
    }
    else{
      this.registerForm.markAllAsTouched();
    }

  }

}
