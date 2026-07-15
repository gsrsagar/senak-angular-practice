import { Component, OnInit, ViewChild } from '@angular/core';
import { Tempservice, User } from './tempservice';
import { Observable } from 'rxjs';
import { FormGroup, FormsModule, NgForm, FormBuilder, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-tempforms',
  standalone: false,
  templateUrl: './tempforms.html',
  styleUrl: './tempforms.scss',
})
export class Tempforms implements OnInit {

  //reactive
  public reactiveUserForm!: FormGroup;

  public users$!: Observable<any>;
  public isEditMode = false;
  public editId: number = 0;
  public userForm: User = {
    username: '',
    emailid: '',
    age: 0,
    role: ''
  }


  constructor(private service: Tempservice,
    private fb: FormBuilder) {

  }

  ngOnInit(): void {
    // 
    this.reloadUsers();
    this.buildReactiveForm();
  }


  buildReactiveForm() {
    this.reactiveUserForm =this.fb.group({
      username: new FormControl('Senak', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]),
      age: new FormControl('', [Validators.required, Validators.min(18), Validators.maxLength(99)]),
      emailid: new FormControl('', [Validators.required, Validators.minLength(8), Validators.maxLength(100)]),
      role: new FormControl('', [Validators.required, Validators.minLength(2), Validators.maxLength(10)])
    });
  }


  reloadUsers() {
    this.users$ = this.service.getAllUsers();
  }


  SubmitForm(form: any) {
    if (form.valid) {
      let body = {
        ...this.userForm
      };
      alert("valid")
      if (this.isEditMode && this.editId > 0) {
        this.updateUser(body);
      }
      else this.createUser(body);
    }
  }

  updateUser(body: User) {
    this.service.updateUser(body, this.editId).subscribe(x => {
      if (x && x?.id) {
        alert("Updated Success");
        this.reloadUsers();
        this.resetForm();
      }
    })
  }

  createUser(body: User) {
    this.service.createUser(body).subscribe(x => {
      if (x && x?.id) {
        alert("Succes Creation");
        this.reloadUsers();
        this.resetForm();
      }
    })
  }

  resetForm() {
    this.userForm = {
      username: '',
      emailid: '',
      age: 0,
      role: ''
    }
  }


  bindUdateUser(user: User) {
    this.editId = user.id as number;
    this.isEditMode = true;
    this.userForm = {
      age: user?.age ?? 0,
      username: user?.username ?? '',
      emailid: user?.emailid ?? '',
      role: user?.role ?? ''
    }
  }

  deleteUser(id: number) {
    this.service.deleteUser(id).subscribe(x => {
      if (x && x?.message) {
        alert("Succes Deletion");
        this.reloadUsers();
      }
    })
  }

  get formControls(){
    return this.reactiveUserForm.controls;
  }
}
