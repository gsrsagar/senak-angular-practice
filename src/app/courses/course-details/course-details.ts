import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationCancel, NavigationEnd, NavigationStart, RouteConfigLoadEnd, RouteConfigLoadStart, Router } from '@angular/router';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-course-details',
  standalone: false,
  templateUrl: './course-details.html',
  styleUrl: './course-details.scss',
})
export class CourseDetails implements OnInit {
  constructor(private route: ActivatedRoute, private router: Router) {

  }

  protected loading =false;


  ngOnInit(): void {
    // Reading Route Params
    this.route.paramMap.subscribe(x => {
      let id = x.get('id');
      console.log("route id", id);
    });

   console.log(" this.route.url", this.route.url);
   console.log(this.route.data);
    // Query Params 

    this.route.queryParamMap.subscribe(x => {
      let name = x.get("name");
      let age = x.get("age");
      let mobile = x.get("mobile");
      console.log("name" + ":" + name);
      console.log("age" + ":" + age);
      console.log("mobile" + ":" + mobile);
    })


    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loading = true;
        console.log("Navigation to MAVIGUN" + event.url);
      }

      if (event instanceof NavigationEnd) {
        console.log("Navigation to MAVIGUN Ended" + event.url);
      }

      if (event instanceof RouteConfigLoadStart) {
        console.log("Navigation to MAVIGUN Route Config Load Start" + event.route.path);
      }

      if (event instanceof RouteConfigLoadEnd) {
        this.loading =false;
        console.log('✅ Lazy loaded module:', event.route.path);
      }
      if (event instanceof NavigationCancel) {
        this.loading = false;
      }
    })


  }
}
