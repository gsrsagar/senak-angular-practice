import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactformsService } from '../reactforms-service';

@Component({
  selector: 'app-reactforms',
  standalone: false,
  templateUrl: './reactforms.html',
  styleUrl: './reactforms.scss'
})
export class Reactforms implements OnInit {

  protected userForm!: FormGroup;


  constructor(private readonly fb: FormBuilder, private service: ReactformsService) {

  }


  ngOnInit(): void {
    this.initializeForm();

    this.userForm.valueChanges.subscribe((value) => {
      //console.log(value.username);
    });

    this.userForm.controls['username'].valueChanges.subscribe((value) => {
      console.log(value);
    });


    this.userForm.controls['username'].addValidators([Validators.required, Validators.maxLength(200)]);
    this.userForm.controls['username'].updateValueAndValidity();
  }

  /**\
   * 
   * {
  "username": "johndoe",
  "emailid": "johndoe@example.com",
  "age": 25,
  "role": "USER"
  }
   */

  public user = {
    username: "Senak 360",
    emailid: "senak360.bharat@gmail.com",
    age: 27,
    role: "USER",
    addresses: [{
      streetno: "23-2-2",
      fulladdress: "Nellore, Andhra Pradesh",
      state: "AP",
      district: 'NELLORE'
    },
    {
      streetno: "34452-1",
      fulladdress: "Mypadudgate, Andhra Pradesh",
      state: "AP",
      district: 'NELLORE'
    },
    {
      streetno: "23-2-2",
      fulladdress: "Stonehousepet, Andhra Pradesh",
      state: "AP",
      district: 'NELLORE'
    }
    ],
    skills: [{
      skill: "Angular",
      version: 19
    }, {
      skill: "React",
      version: '16.8'
    }]
  }

  initializeForm() {

    this.userForm = this.fb.group({
      username: new FormControl('', [
        Validators.required,

        Validators.minLength(3),
        Validators.maxLength(20)
      ]),
      emailid: ['sagar@gmail.com', [
        Validators.required,
        Validators.email
      ]],
      age: [27, [
        Validators.required,
        Validators.min(18),
        Validators.max(100)
      ]],
      role: ['HR', Validators.required], // default value
      addresses: new FormArray([]),
      skills: new FormArray([])
    });


    this.userForm.patchValue({ username: "GSR" });

    this.userForm.patchValue({ emailid: "senak@gmail.com" });

    // this.userForm.setValue(this.user);

    if (this.user) {
      this.buildFormBasedOnData(this.user);
    }


  }


  // this.userForm.get("adrressess");

  //This Video is for Binding and Grouping Multiple Inputs

  get skillsList(): any {
    return (this.userForm.get('skills') as FormArray)?.controls;
  }

  get addressList(): any {
    return (this.userForm.get('addresses') as FormArray)?.controls;
  }

  get skills(): any {
    return (this.userForm.get('skills') as FormArray);
  }

  get addressess(): any {
    return (this.userForm.get('addresses') as FormArray);
  }

  public addNewSkill() {
    this.skills.push(this.addSkill());
  }

  public removeSkill(i: number) {
    this.skills.controls.splice(i, 1);
  }

  public addSkill(skill = '', version = '') {
    return new FormGroup({
      skill: new FormControl(skill, []),
      version: new FormControl(version, [])
    })
  }

  public buildFormBasedOnData(user: any) {
    this.userForm = new FormGroup({
      username: new FormControl(user?.username ?? '', [
      ]),
      age: new FormControl(user?.age ?? '', []),
      role: new FormControl(user?.role ?? '', []),
      emailid: new FormControl(user?.emailid ?? '', []),
      addresses: new FormArray([]),
      skills: new FormArray([])
    });

    this.buildSKills(user.skills);
    this.buildddress(user.addresses);
  }


  public buildSKills(skills: any) {
    skills.forEach((skill: any) => {
      this.skills.push(this.addSkill(skill.skill, skill.version));
    })
  }

  public buildddress(addresses: any) {
    addresses.forEach((address: any) => {
      this.addressess.push(this.addNewAddress(address.streetno, address.fulladdress, address.state, address.city))
    })
  }

  public addNewAddress(streetno = '', fulladdress = '', state = '', district = '') {
    return new FormGroup({
      streetno: new FormControl(streetno, []),
      fulladdress: new FormControl(fulladdress, []),
      state: new FormControl(state, []),
      district: new FormControl(district, [])
    })
  }


  public onSubmit(form: any) {
    if (form.valid) {
      alert("Is valid" + form.valid);
      const body = { ...this.userForm.getRawValue() };
      const user ={
        username:body.username,
        age:body.age,
        role:body.role,
        emailid:body.emailid
      }
      this.service.addUser(user).subscribe(x => {
        if (x.id) {
          alert("success" + x.id);
        }
      });
      alert(JSON.stringify(body))

    }
  }
}
