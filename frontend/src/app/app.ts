import { Component, OnInit } from '@angular/core';
import { UserService } from './services/user.service';
import { RouterOutlet } from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ CommonModule],
  templateUrl: './app.html',
})
export class App implements OnInit {
  users:any[] = [];
  constructor(private userService:UserService){}
  ngOnInit(){
    this.userService.getUsers()
      .subscribe(res => this.users = res);
  }
}
