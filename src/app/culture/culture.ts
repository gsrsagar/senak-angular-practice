import { Component, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { CultureDetails } from './culture-details/culture-details';

@Component({
  selector: 'app-culture', // <app-culture></app-culture>
  standalone: false,
  templateUrl: './culture.html',
  styleUrl: './culture.scss',
})
export class Culture {

  public age:number =27;
  public name:string="Sagar GSR";
  public isActive:boolean = true;

  @ViewChild(CultureDetails) cultureDetailsComponent!: CultureDetails;

  public culture:any ={
    name:"Bharat Hindu",
    age: 650000,
    description: "A vibrant culture with rich traditions"
  }


  public cultureForm!:NgForm;
  clickStudent(event:any){

  }

  catchResponse(event:any){
    alert("Response from child component : "+event);
  }

  // Data biding - {{age  }} - string interpolation - html - on way 
  // one way binding [key] = "age" // propery - one way binding
  // 2 way binding [(key)] ="age"  // 2 way binding - ngModel
  // event binding (onclick) = "function()"// event biding 

  getNgStyles(){
    // console.log(this.cultureDetailsComponent.cultureName); 
    if(this.isActive){
      return {
        'background-color': 'green',
        'color': 'white'
      };
    } else {
      return {
        'background-color': 'red',
        'color': 'white'
      };
    }
  }

  clickedSubmitted(event:any){
    // event.stopPropagation();
    alert("Clicked Submit Button");
  }

  getIsActive(){
    if(this.isActive){
      return "Active";
    } else {
      return "InActive";
    }
  }

  onChange(event:any){
    alert("Value Changed");
    alert(event.target.value);
  }
}
