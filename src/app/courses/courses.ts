import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, Input, OnChanges, OnDestroy, OnInit, SimpleChange, SimpleChanges } from '@angular/core';
import { Course, UserType } from '../_shared/models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
  styleUrl: './courses.scss',
  standalone: false
})
export class Courses implements OnInit,
  OnChanges, DoCheck, AfterContentInit,
  AfterContentChecked, AfterViewInit,
  AfterViewChecked, OnDestroy {


  @Input() courses: any[] = [
    { id: 1,  courseDuration:"3 months", courseName: "Java Full stack", courseDescription: "This is Java Full Stack Courses" },
    { id: 2, courseDuration:"3 months", name: "Dotnet Full stack", description: "This is Dotnet Full Stack Courses" },
    { id: 3, courseDuration:"3 months", name: "Python Full stack", description: "This is Python Full Stack Courses" }

  ];

  constructor(private router:Router){

  }
  //  public courses: Course[] = [
  //   {
  //     courseId: 1,
  //     courseName: "Dotnet Full Stack Developer",
  //     courseDuration: "6 Months",
  //     courseDescription: "This is a Dotnet Full Stack Developer Course",
  //     subjects: [{
  //       subjectId: 1,
  //       subjectName: "C#",
  //       subjectDescription: "This is a C# Subject",
  //       modules: [{
  //         moduleId: 1,
  //         moduleName: "C# Basics",
  //         topics: ["Variables", "Data Types", "Operators"],
  //         materialsLinks: ["https://example.com/csharp-basics"],
  //         youtubeLinks: ["https://youtube.com/csharp-basics"]
  //       }]
  //     }]
  //   },
  //   {
  //     courseId: 2,
  //     courseName: "Java Full Stack Developer",
  //     courseDuration: "6 Months",
  //     courseDescription: "Comprehensive Java Full Stack Development course covering backend with Spring Boot and modern frontend technologies.",
  //     subjects: [{
  //       subjectId: 1,
  //       subjectName: "Java Programming",
  //       subjectDescription: "Core Java and Object-Oriented Programming concepts",
  //       modules: [{
  //         moduleId: 1,
  //         moduleName: "Java Fundamentals",
  //         topics: ["Variables & Data Types", "Control Statements", "OOP Concepts", "Exception Handling"],
  //         materialsLinks: ["https://example.com/java-fundamentals"],
  //         youtubeLinks: ["https://youtube.com/java-basics"]
  //       }]
  //     }]
  //   },
  //   {
  //     courseId: 3,
  //     courseName: "Python Full Stack Developer",
  //     courseDuration: "6 Months",
  //     courseDescription: "Master Python for backend development with Django/Flask and frontend technologies.",
  //     subjects: [{
  //       subjectId: 1,
  //       subjectName: "Python Programming",
  //       subjectDescription: "Python fundamentals and advanced concepts for full stack development",
  //       modules: [{
  //         moduleId: 1,
  //         moduleName: "Python Basics",
  //         topics: ["Variables & Data Types", "Functions", "OOP in Python", "File Handling", "Modules & Packages"],
  //         materialsLinks: ["https://example.com/python-basics"],
  //         youtubeLinks: ["https://youtube.com/python-tutorial"]
  //       }]
  //     }]
  //   },
  //   {
  //     courseId: 4,
  //     courseName: "MERN Stack Developer",
  //     courseDuration: "6 Months",
  //     courseDescription: "Complete MERN Stack course - MongoDB, Express.js, React.js, Node.js",
  //     subjects: [{
  //       subjectId: 1,
  //       subjectName: "MERN Stack",
  //       subjectDescription: "Full Stack JavaScript Development using MERN",
  //       modules: [{
  //         moduleId: 1,
  //         moduleName: "React Fundamentals",
  //         topics: ["JSX", "Components", "Props & State", "Hooks", "Routing"],
  //         materialsLinks: ["https://example.com/react-basics"],
  //         youtubeLinks: ["https://youtube.com/react-tutorial"]
  //       }]
  //     }]
  //   }
  // ];

  ngAfterContentChecked(): void {
    // throw new Error('Method not implemented.');
  }
  ngDoCheck(): void {
    console.log("ngDoCheck called");
    this.courses = this.courses.map(course => { return { ...course, isCOmpleted: true } });
    console.log("ngDoCheck called", this.courses);
  }

  ngOnChanges(simpleChanges: SimpleChanges): void {
    console.log("ngOnChanges called Previous Value  ", simpleChanges['courses'].previousValue);
    console.log("ngOnChanges called Current Value", simpleChanges['courses'].currentValue);

  }

  ngOnInit(): void {
    console.log("After  onINit Called", this.courses);
    // entry point for app 
    // call api to load coruses -> SERVICE -> HTTPCLIENT -> API -> RESPONSE -> DATA -> COURSES
  }

  ngAfterContentInit(): void {
    console.log("After  ngAfterContentInit Called", this.courses);
  }

  ngAfterViewInit(): void {
    console.log("After  ngAfterViewInit Called", this.courses);
  }

  ngAfterViewChecked(): void {
    console.log("After  ngAfterViewChecked Called", this.courses);
  }

  ngOnDestroy(): void {
    console.log("After  ngOnDestroy Called", this.courses);
  }


  openCourse(id:any){
    this.router.navigateByUrl(`/courses/${id}`)
  }






  name: string = "Sagar";
  age: number = 28;
  mobile: number = 934432222;
  isLoggedIn: boolean = false;
  emailId: string = "sagar@example.com"
  date = new Date();
  public userType: UserType = UserType.HR;


  // OnInit-> interface -> ngOnINit()-> 
}
