import { Component, signal } from '@angular/core';
import { AppService } from './_shared/App.Service';
import { Course, UserType } from './_shared/models';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('SenakPractice');
  name: string = "Sagar";
  age: number = 28;
  mobile: number = 934432222;
  isLoggedIn: boolean = false;
  emailId: string = "sagar@example.com"
  date = new Date();
  public userType:UserType = UserType.HR;

  public courses: Course[] = [
    {
      courseId: 1,
      courseName: "Dotnet Full Stack Developer",
      courseDuration: "6 Months",
      courseDescription: "This is a Dotnet Full Stack Developer Course",
      subjects: [{
        subjectId: 1,
        subjectName: "C#",
        subjectDescription: "This is a C# Subject",
        modules: [{
          moduleId: 1,
          moduleName: "C# Basics",
          topics: ["Variables", "Data Types", "Operators"],
          materialsLinks: ["https://example.com/csharp-basics"],
          youtubeLinks: ["https://youtube.com/csharp-basics"]
        }]
      }]
    },
    {
      courseId: 2,
      courseName: "Java Full Stack Developer",
      courseDuration: "6 Months",
      courseDescription: "Comprehensive Java Full Stack Development course covering backend with Spring Boot and modern frontend technologies.",
      subjects: [{
        subjectId: 1,
        subjectName: "Java Programming",
        subjectDescription: "Core Java and Object-Oriented Programming concepts",
        modules: [{
          moduleId: 1,
          moduleName: "Java Fundamentals",
          topics: ["Variables & Data Types", "Control Statements", "OOP Concepts", "Exception Handling"],
          materialsLinks: ["https://example.com/java-fundamentals"],
          youtubeLinks: ["https://youtube.com/java-basics"]
        }]
      }]
    },
    {
      courseId: 3,
      courseName: "Python Full Stack Developer",
      courseDuration: "6 Months",
      courseDescription: "Master Python for backend development with Django/Flask and frontend technologies.",
      subjects: [{
        subjectId: 1,
        subjectName: "Python Programming",
        subjectDescription: "Python fundamentals and advanced concepts for full stack development",
        modules: [{
          moduleId: 1,
          moduleName: "Python Basics",
          topics: ["Variables & Data Types", "Functions", "OOP in Python", "File Handling", "Modules & Packages"],
          materialsLinks: ["https://example.com/python-basics"],
          youtubeLinks: ["https://youtube.com/python-tutorial"]
        }]
      }]
    },
    {
      courseId: 4,
      courseName: "MERN Stack Developer",
      courseDuration: "6 Months",
      courseDescription: "Complete MERN Stack course - MongoDB, Express.js, React.js, Node.js",
      subjects: [{
        subjectId: 1,
        subjectName: "MERN Stack",
        subjectDescription: "Full Stack JavaScript Development using MERN",
        modules: [{
          moduleId: 1,
          moduleName: "React Fundamentals",
          topics: ["JSX", "Components", "Props & State", "Hooks", "Routing"],
          materialsLinks: ["https://example.com/react-basics"],
          youtubeLinks: ["https://youtube.com/react-tutorial"]
        }]
      }]
    }
  ];

  constructor(private appService: AppService) {

  }

  print(): void {
    console.log(this.age);
    this.appService.getAPIFakeAPI();
  }

}
