import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; 

import { HttpClientModule } from '@angular/common/http';  

@Component({
  selector: 'app-root',
    standalone: true,
  imports: [FormsModule, CommonModule, RouterOutlet, HttpClientModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
 
}

