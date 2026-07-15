import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Courses } from './courses/courses';
import { App } from './app.component';
import { Culture } from './culture/culture';
import { HomeComponent } from './home/home.component';
import { Layout } from './@core/layout/layout';
import { Tempforms } from './tempforms/tempforms';
import { Reactforms } from './reactforms/reactforms';
import { Rxjsoperators } from './rxjsoperators/rxjsoperators';
import { NgrxStoreExample } from './ngrx-store-example/ngrx-store-example';


const routes = [

  { path: 'courses', loadChildren: () => import('./courses/course.module').then((m: any) => m.CourseModule) },
  { path: 'home', component: HomeComponent },
  { path: 'culture', component: Culture },
  { path: 'tempforms', component: Tempforms },
   { path: 'reactforms', component: Reactforms },
   { path:'rxjs-operators', component:Rxjsoperators},
   { path:'ngrx-store',component:NgrxStoreExample},
  { path: '', component: HomeComponent }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
