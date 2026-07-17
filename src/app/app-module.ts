import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { provideHttpClient } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { EffectsModule } from '@ngrx/effects';
import { StoreModule } from '@ngrx/store';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';
import { CoreModule } from './@core/core.module';
import { AppClickerDirectice } from './_shared/app-clicker-directice';
import { AppService } from './_shared/App.Service';
import { CurrencyPipe } from './_shared/CurrencyPipe';
import { AppApproveHighlighter } from './_shared/HighlighterDirective';
import { StringPipePipe } from './_shared/string-pipe-pipe';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app.component';
import { CourseModule } from './courses/course.module';
import { CourseService } from './courses/courses.service';
import { Culture } from './culture/culture';
import { CultureDetails } from './culture/culture-details/culture-details';
import { HomeComponent } from './home/home.component';
import { Homeservice } from './home/homeservice';
import { NgrxStoreExample } from './ngrx-store-example/ngrx-store-example';
import { StoreEffects } from './ngrx-store-example/stores/effects';
import { userReducer } from './ngrx-store-example/stores/reducers';
import { UserServiceStore } from './ngrx-store-example/stores/store-service';
import { ExponentialPipe } from './pipestransform/pipedecimal';
import { Pipestransform } from './pipestransform/pipestransform';
import { ReactformsService } from './reactforms-service/reactforms-service';
import { Reactforms } from './reactforms/reactforms';
import { Tempforms } from './tempforms/tempforms';
import { Tempservice } from './tempforms/tempservice';
import { RxjsOperators } from './rxjs-operators/rxjs-operators';
import { RxjsChild } from './rxjs-operators/rxjs-child/rxjs-child';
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
    NgrxStoreExample,
    RxjsOperators,
    RxjsChild,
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
    StoreDevtoolsModule.instrument({ maxAge: 25 }),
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
export class AppModule {}
