import { Component, inject, OnInit } from '@angular/core';
import { LoginServiceService } from '../../core/services/login/login-service.service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  constructor() { }
  loginService =inject(LoginServiceService);
  ngOnInit(): void {
    this.getusers();
  }
  getusers(){
    return this.loginService.getAlluser().subscribe((res : any) =>{

    });
  }
}
