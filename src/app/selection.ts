import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class Selection {

  private apiUrl = 'http://localhost:8080/rest/application'; // backend Spring Boot API

  constructor(private http: HttpClient) { }

  // save user selection
  saveSelection(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/saveFormData`, data);
  }

  // save user selection
  saveUserRegistration(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/saveRegistration`, data);
  }

  // get all saved selections
  getSelections(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // ✅ Fetch hobbies list from backend
  getHobbies(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/hobbies`);
  }
  // ✅ Fetch gender options
  getGenders(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/genders`);
  }

  // ✅ Fetch color options
  getColors(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/colors`);
  }
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/getAllUsers`);
  }
  deleteUser(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteUser/${id}`);
  }

  updateUser(user: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/updateUser/${user.id}`, user);
  }
  
}
