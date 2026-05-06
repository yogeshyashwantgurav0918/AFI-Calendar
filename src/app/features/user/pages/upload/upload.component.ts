import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.component.html',
  styleUrl: './upload.component.css'
})
export class UploadComponent {

  date: string = '';

  location: string = 'Loma';
  userName: string = 'John';
  type: string = '';
  dueDate: string = '';
  uploadDate: string = '';
  task: string = '';

  attachment: string = '';
  file!: File;

  genieNumber: string = 'RITM000000001';

  notApplicable: boolean = false;
  reason: string = 'this is the reson';

  comments: string = '';
  superUserComments: string = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.date = this.route.snapshot.paramMap.get('date') || '';

    const taskSlug = this.route.snapshot.paramMap.get('task') || '';

    this.task = taskSlug
      .replace(/-/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());

    this.uploadDate = new Date().toISOString().split('T')[0];
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.file = input.files[0];
      this.attachment = this.file.name;
    }
  }

  submitTask() {
    const payload = {
      location: this.location,
      userName: this.userName,
      type: this.type,
      dueDate: this.dueDate,
      uploadDate: this.uploadDate,
      task: this.task,
      genieNumber: this.genieNumber,
      notApplicable: this.notApplicable,
      reason: this.notApplicable ? this.reason : '',
      comments: this.comments,
      superUserComments: this.superUserComments
    };

    console.log('Payload:', payload);
    console.log('File:', this.file);

    alert('Task Submitted Successfully ✅');
  }
  onToggleNA() {
  if (!this.notApplicable) {
    this.reason = '';
  } else {
    this.reason = 'this is the reson';
  }
}
}
