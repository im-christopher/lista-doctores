export interface Doctor {
	id: string; // UUID simple
	nombre: string;
	especialidad: string;
	fotoUrl: string; // puede ser dataURL o URL externa
	telefono?: string;
	email?: string;
}

export function createEmptyDoctor(): Doctor {
	return {
		id: crypto.randomUUID(),
		nombre: '',
		especialidad: '',
		fotoUrl: '',
		telefono: '',
		email: ''
	};
}
