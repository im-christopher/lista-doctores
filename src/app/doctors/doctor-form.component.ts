import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, ActivatedRoute } from '@angular/router';
import { DoctorService } from '../core/services/doctor.service';
import { Doctor, createEmptyDoctor } from '../core/models/doctor.model';

@Component({
  standalone: true,
  selector: 'app-doctor-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './doctor-form.component.html',
  styleUrls: ['./doctor-form.component.scss']
})
export class DoctorFormComponent implements OnInit {
  form!: FormGroup;
  editMode = false;
  doctorId!: string;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private doctorService: DoctorService
  ) {}

  ngOnInit() {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      especialidad: ['', Validators.required],
      telefono: [''],
      email: ['', [Validators.email]],
      fotoUrl: [''] // mantenemos campo para compatibilidad aunque no se usa
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const doctor = this.doctorService.obtener(id);
      if (doctor) {
        this.editMode = true;
        this.doctorId = doctor.id;
        this.form.patchValue(doctor);
      }
    }
  }

  // manejo de foto removido

  guardar() {
    if (this.form.invalid) return;
    const valores = this.form.value;
    if (this.editMode) {
      this.doctorService.actualizar(this.doctorId, valores);
    } else {
      const nuevo: Doctor = { ...createEmptyDoctor(), ...valores };
      this.doctorService.agregar(nuevo);
    }
    this.router.navigate(['/doctores']);
  }

  cancelar() {
    this.router.navigate(['/doctores']);
  }
}