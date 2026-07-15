import { NgModule } from "@angular/core";
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { Layout } from "./layout/layout";
import { Main } from "./main/main";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { AppRoutingModule } from "../app-routing-module";




@NgModule({
     declarations: [Header, Footer, Layout, Main],
    imports: [CommonModule,RouterModule],
    exports:[Layout]
})
export class CoreModule {

}