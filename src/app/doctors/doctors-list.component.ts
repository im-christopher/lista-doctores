import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatListModule } from '@angular/material/list';
import { FormsModule } from '@angular/forms';
import { DoctorService } from '../core/services/doctor.service';
import { Doctor } from '../core/models/doctor.model';

@Component({
  standalone: true,
  selector: 'app-doctors-list',
  imports: [
    CommonModule,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatListModule,
    FormsModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './doctors-list.component.html',
  styleUrls: ['./doctors-list.component.scss']
})
export class DoctorsListComponent {
  doctores = computed<Doctor[]>(() => this.doctorService.doctores());
  // Lista directa sin filtro buscador

  trackById(index: number, item: Doctor) { return item.id; }

  constructor(private doctorService: DoctorService) {}

  eliminar(id: string) {
    if (confirm('¿Eliminar doctor?')) {
      this.doctorService.eliminar(id);
    }
  }
}