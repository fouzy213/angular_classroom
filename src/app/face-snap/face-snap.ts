import { Component, Input } from '@angular/core';
import { FaceSnapType } from '../models/face-snap-type';
import { DatePipe, NgClass, NgStyle } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-face-snap',
  imports: [NgStyle, NgClass, DatePipe],
  templateUrl: './face-snap.html',
  styleUrl: './face-snap.scss',
})
export class FaceSnap {
  @Input() faceSnap!: FaceSnapType;

  constructor(private router: Router) {}

  onVieuwFaceSnap() {
    this.router.navigateByUrl(`facesnaps/${this.faceSnap.id}`);
  }
}
