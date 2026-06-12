import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-root',
  imports: [MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
