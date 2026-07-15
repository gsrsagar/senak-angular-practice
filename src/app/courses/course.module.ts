import { NgModule } from "@angular/core";
import { NgModel } from "@angular/forms";
import { Courses } from "./courses";
import { RouterModule } from "@angular/router";
import { CourseDetails } from "./course-details/course-details";
import { CommonModule } from "@angular/common";
import { BrowserModule } from "@angular/platform-browser";


// localhost:4200/courses
const routes = [
    { path: 'courses', component: Courses },
    { path: 'courses/:id', component: CourseDetails, data: { isLoggedin: true } } //rotue param
]
@NgModule({
    declarations: [Courses, CourseDetails],
    imports: [CommonModule, RouterModule.forChild(routes)]
})
export class CourseModule {

}