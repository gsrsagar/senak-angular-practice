import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Culture } from './culture/culture';
import { HomeComponent } from './home/home.component';
import { NgrxStoreExample } from './ngrx-store-example/ngrx-store-example';
import { Reactforms } from './reactforms/reactforms';
import { Tempforms } from './tempforms/tempforms';
import { RxjsOperators } from './rxjs-operators/rxjs-operators';


const routes = [

  { path: 'courses', loadChildren: () => import('./courses/course.module').then((m: any) => m.CourseModule) },
  { path: 'home', component: HomeComponent },
  { path: 'culture', component: Culture },
  { path: 'tempforms', component: Tempforms },
  { path: 'reactforms', component: Reactforms },
  { path: 'rxjs', component: RxjsOperators },
  { path: '', component: HomeComponent }
]

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
