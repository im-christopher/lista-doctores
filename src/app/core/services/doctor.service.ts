import { Injectable, signal } from '@angular/core';
import { Doctor } from '../models/doctor.model';

const STORAGE_KEY = 'doctores';

@Injectable({ providedIn: 'root' })
export class DoctorService {
	// Signal con lista actual
	readonly doctores = signal<Doctor[]>([]);

	constructor() {
		this.cargar();
		if (this.doctores().length === 0) {
			this.semillaInicial();
		}
	}

	private cargar() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (raw) {
				this.doctores.set(JSON.parse(raw));
			}
		} catch (e) {
			console.error('Error cargando doctores', e);
		}
	}

	private guardar() {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(this.doctores()));
	}

	private semillaInicial() {
		const inicial: Doctor[] = [
			{
				id: crypto.randomUUID(),
				nombre: 'Dra. Ana López',
				especialidad: 'Cardiología',
				fotoUrl: 'https://via.placeholder.com/96x96.png?text=Ana',
				telefono: '555-1234',
				email: 'ana@example.com'
			},
			{
				id: crypto.randomUUID(),
				nombre: 'Dr. José Pérez',
				especialidad: 'Pediatría',
				fotoUrl: 'https://via.placeholder.com/96x96.png?text=Jose',
				telefono: '555-5678',
				email: 'jose@example.com'
			}
		];
		this.doctores.set(inicial);
		this.guardar();
	}

	listar(): Doctor[] {
		return this.doctores();
	}

	obtener(id: string): Doctor | undefined {
		return this.doctores().find(d => d.id === id);
	}

	agregar(d: Doctor) {
		this.doctores.update(arr => [...arr, d]);
		this.guardar();
	}

	actualizar(id: string, cambios: Partial<Doctor>) {
		this.doctores.update(arr => arr.map(d => d.id === id ? { ...d, ...cambios } : d));
		this.guardar();
	}

	eliminar(id: string) {
		this.doctores.update(arr => arr.filter(d => d.id !== id));
		this.guardar();
	}
}
