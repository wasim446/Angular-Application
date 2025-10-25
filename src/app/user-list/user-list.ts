
import { Component, OnInit } from '@angular/core';
import { Selection } from '../selection'; // Your existing service
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MyHighlight } from '../my-highlight';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmailValidator, FormsModule } from '@angular/forms';
// import * as bootstrap from
declare var bootstrap: any;

@Component({
  selector: 'app-user-list',
  imports: [FormsModule, CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})

export class UserList implements OnInit {
  users: any[] = [];
  editForm!: FormGroup;
  selectedUserId!: number;

  constructor(private selection: Selection, private router: Router, private fb: FormBuilder) {

    this.editForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      age: [null, Validators.required]
    });
    // runs when component is initialized after navigation wasim test

  }

  ngOnInit(): void {
    this.router.routeReuseStrategy.shouldReuseRoute = () => false;
    console.log('✅ UserListComponent initialized');

    this.loadUsers();
  }

  loadUsers() {
    console.log('📡 Loading users...');
    setTimeout(() => {
      this.selection.getAllUsers().subscribe({
        next: (data) => {
          this.users = data;
          console.log('✅ Users loaded:', data);
        },
        error: (err) => console.error('❌ Error:', err)
      });
    }, 0);
  }

  //   editUser(user: any) {
  //   console.log('✏️ Editing user:', user);
  //   // You can navigate to another page or open a form
  //   this.router.navigate(['/addUser'], { state: { user } });
  // }

  editUser(user: any) {
    console.log("Edit modal. ")
    this.selectedUserId = user.id;
    this.editForm.patchValue(user);
    const modalElement = document.getElementById('editUserModal');
    if (modalElement) {
      const modal = new bootstrap.Modal(modalElement);
      modal.show();
    }
  }

 updateUser() {
    if (this.editForm.valid) {
      const updatedData = { ...this.editForm.value, id: this.selectedUserId };
      this.selection.updateUser(updatedData).subscribe({
        next: () => {
          console.log('✅ User updated successfully');
          this.loadUsers();
          const modalElement = document.getElementById('editUserModal');
          if (modalElement) {
            const modal = bootstrap.Modal.getInstance(modalElement);
            modal?.hide();
          }
        },
        error: (err) => console.error('❌ Update failed:', err)
      });
    }
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.selection.deleteUser(id).subscribe({
        next: () => {
          console.log('🗑️ User deleted successfully');
          this.loadUsers(); // refresh list after delete
        },
        error: (err) => console.error('❌ Error deleting user:', err)
      });
    }
  }

}
