import { Component, signal, Directive, OnInit } from '@angular/core';
import { Router , RouterModule } from '@angular/router';
import { EmailValidator, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Selection } from '../selection';
import { ASTWithName } from '@angular/compiler';
import { MyHighlight } from '../my-highlight';


// Create a signal with the `signal` function.
const firstName = signal('Morgan');
// Read a signal value by calling it— signals are functions.
console.log(firstName());
// Change the value of this signal by calling its `set` method with a new value.
firstName.set('Jaime');
// You can also use the `update` method to change the value
// based on the previous value.
firstName.update(name => name.toUpperCase());

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, MyHighlight, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home implements OnInit{

  protected readonly title = signal('my-first-angular-app-wasim');
  userName: string = '';
  color: string = '';
  gender: string = '';


  // ✅ Instead of object, use array
  hobbiesList = ['Reading', 'Coding', 'Traveling', 'Music', 'Sports'];

  // ✅ store selected hobbies
  selectedHobbies: string[] = [];

  userForm: FormGroup;

  hobbies = {
    reading: false,
    coding: false,
    traveling: false
  };
  name: string = '';
  email2: string = '';
  age: number | null = null;

  colors: any[] = [];
  selectedColor: string = '';

  submitForm() {
    console.log("Form Submitted!");
    console.log("Name:", this.name);
    console.log("Email:", this.email2);
    console.log("Age:", this.age);
  }

  onHobbyChange(event: any) {
    const value = event.target.value;
    if (event.target.checked) {
      this.selectedHobbies.push(value);
    } else {
      this.selectedHobbies = this.selectedHobbies.filter(h => h !== value);
    }
  }

  constructor(private router: Router, private selection: Selection, private fb: FormBuilder) {

    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)]],
      age: [Validators.required, Validators.min(18)]
    });

  }

  //  ngOnInit() {
  //     // Example usage
  //     console.log("Home component loaded");
  //     this.selection.getHobbies().subscribe(data => {
  //       console.log("Hobbies from service:", data);
  //     });
  //  }

  ngOnInit(): void {
    this.selection.getColors().subscribe(data => {
      this.colors = data;
    });
  }

  goToRegistration() {
    this.router.navigate(['/register']); // redirects to registration page
  }

  onSubmit() {
    if (this.userForm.valid) {
      const formData = this.userForm.value;
      console.log("Submitting data:", formData);

      // 🔹 Replace URL below with your backend endpoint
      this.selection.saveUserRegistration(formData).subscribe({
        next: (response) => {
          console.log('✅ Data saved successfully:', response);
          alert('Form submitted successfully!');
          this.userForm.reset();
        },
        error: (error) => {
          console.error('❌ Error saving data:', error);
          alert('Something went wrong while saving data.');
        }
      });
    } else {
      console.warn("Form is invalid DD");
      this.userForm.markAllAsTouched(); // highlights all invalid fields
    }
  }

  sayHello() {
    alert("Hello from Angular!");
  }
  // ✅ This method will be called from the form
  saveSelection(form: any) {
    if (form.valid) {
      const payload = {
        userName: this.userName,
        color: this.selectedColor,
        gender: this.gender,
        hobbies: this.selectedHobbies
      };

      console.log("Submitting form data:", payload);

      this.selection.saveSelection(payload).subscribe({
        next: response => {
          console.log("Saved successfully:", response);
          alert("Selection saved!");
          form.resetForm({
            userName: '',
            color: '',
            gender: '',
            hobbies: []
          });
        },
        error: err => {
          console.error("Error saving selection:", err);
        }
      });
    } else {
      alert("Form is invalid!");
    }
  }

}
