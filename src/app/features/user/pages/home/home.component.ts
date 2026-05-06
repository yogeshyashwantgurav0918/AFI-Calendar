import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format
} from 'date-fns';
import { Router } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  weeks: any[] = [];
  constructor(private router: Router) { }

  ngOnInit() {
    this.generateFixedCalendar();
  }

  // generateFixedCalendar() {
  //   const daysInMonth = 31; // Jan 2021 (static for now)
  //   let currentDay = 1;

  //   const labels = [
  //     'Monthly',
  //     'Qtrly',
  //     'Half Yearly',
  //     'Yearly',
  //     'As above'
  //   ];

  //   this.weeks = [];

  //   for (let i = 0; i < 5; i++) {
  //     let week: any = {
  //       label: labels[i] || 'As above',
  //       days: []
  //     };

  //     for (let j = 0; j < 7; j++) {
  //       if (currentDay <= daysInMonth) {
  //         week.days.push({
  //           day: currentDay,
  //           task: currentDay === 1 ? 'Monthly Restoration' : null
  //         });
  //         currentDay++;
  //       } else {
  //         week.days.push(null);
  //       }
  //     }

  //     this.weeks.push(week);
  //   }
  // }
  generateFixedCalendar() {
    const daysInMonth = 31;
    let currentDay = 1;

    const labels = [
      'Monthly',
      'Qtrly',
      'Half Yearly',
      'Yearly'
    ];

    this.weeks = [];

    for (let i = 0; i < labels.length; i++) {
      let week: any = {
        label: labels[i],
        days: []
      };

      for (let j = 0; j < 7; j++) {
        if (currentDay <= daysInMonth) {
          week.days.push({
            day: currentDay,
            task: currentDay === 1 ? 'Monthly Restoration' : null
          });
          currentDay++;
        } else {
          week.days.push(null);
        }
      }

      this.weeks.push(week);
    }
  }
goToUpload(day: any) {
  console.log('Clicked:', day);


//  this.router.navigate(['/user/upload', day.day], {
//     queryParams: {
//       task: day.task
//     }
//   });
const taskSlug = day.task
    .toLowerCase()
    .replace(/\s+/g, '-'); // Monthly Restoration → monthly-restoration

  this.router.navigate(['/user/upload', day.day, taskSlug]);
}
}
