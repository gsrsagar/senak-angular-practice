import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, platformBrowser } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app.component';
import { Courses } from './courses/courses';
import { HomeComponent } from './home/home.component';
import { AppApproveHighlighter } from './_shared/HighlighterDirective';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CurrencyPipe } from './_shared/CurrencyPipe';
import { StringPipePipe } from './_shared/string-pipe-pipe';
import { AppClickerDirectice } from './_shared/app-clicker-directice';
import { AppService } from './_shared/App.Service';
import { Culture } from './culture/culture';
import { CultureDetails } from './culture/culture-details/culture-details';
import { CourseService } from './courses/courses.service';
import { Homeservice } from './home/homeservice';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { Pipestransform } from './pipestransform/pipestransform';
import { ExponentialPipe } from './pipestransform/pipedecimal';
import { CoreModule } from './@core/core.module';
import { Layout } from './@core/layout/layout';
import { Header } from './@core/header/header';
import { Footer } from './@core/footer/footer';
import { Main } from './@core/main/main';
import { CourseModule } from './courses/course.module';
import { Tempforms } from './tempforms/tempforms';
import { Tempservice } from './tempforms/tempservice';
import { Reactforms } from './reactforms/reactforms';
import { ReactformsService } from './reactforms-service/reactforms-service';
import { Rxjsoperators } from './rxjsoperators/rxjsoperators';
import { Rxjschild } from './rxjsoperators/rxjschild/rxjschild';
import { NgrxStoreExample } from './ngrx-store-example/ngrx-store-example';
import { UserServiceStore } from './ngrx-store-example/stores/store-service';
import { StoreModule } from '@ngrx/store';
import { userReducer } from './ngrx-store-example/stores/reducers';
import { EffectsModule } from '@ngrx/effects';
import { StoreEffects } from './ngrx-store-example/stores/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
@NgModule({
  declarations: [
    CurrencyPipe,
    App,
    HomeComponent,
    AppApproveHighlighter,
    StringPipePipe,
    AppClickerDirectice,
    Culture,
    CultureDetails,
    Pipestransform,
    ExponentialPipe,
    Tempforms,
    Reactforms,
    ReactformsService,
    Rxjsoperators,
    Rxjschild,
    NgrxStoreExample,
  ],
  imports: [
    FormsModule,
    CoreModule,
    CourseModule,
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    StoreModule.forRoot({ users: userReducer }),
    EffectsModule.forRoot([StoreEffects]),
    StoreDevtoolsModule.instrument({ maxAge: 25 })
  ],

  exports: [Culture],

  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    Tempservice,
    AppService,
    CourseService,
    Homeservice,
    ReactformsService,
    UserServiceStore,

  ],

  bootstrap: [App],
})
export class AppModule { }
