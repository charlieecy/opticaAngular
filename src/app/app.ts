import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Validaciones } from './validaciones';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  opticaForm!: FormGroup;
  provinciaAuto: string = '';
  mostrarModalFinal: boolean = false;

  dolenciasOpciones = [
    'Miopía',
    'Hipermetropía',
    'Astigmatismo',
    'Ojos cansados'
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.opticaForm = this.fb.group({
      nombre: ['', [Validators.required, Validaciones.validarString(2, 100)]],
      email: ['', [Validators.required, Validaciones.validarEmail]],
      telefono: ['', [Validators.required, Validaciones.validarTelefono]],
      cp: ['', [Validators.required, Validaciones.validarCP]],
      provincia: [{ value: '', disabled: true }],
      producto: ['Lentillas', Validators.required],
      dolencias: [[], Validators.required],
      fecha: ['', [Validators.required, Validaciones.validarFecha]],
      comentarios: [''],
      aceptar: [false, Validators.requiredTrue]
    }, { updateOn: 'blur' });

    // Escuchar cambios en el código postal para actualizar la provincia
    this.opticaForm.get('cp')?.valueChanges.subscribe(cp => {
      if (cp) {
        this.provinciaAuto = Validaciones.obtenerProvincia(cp);
        this.opticaForm.get('provincia')?.setValue(this.provinciaAuto);
      } else {
        this.provinciaAuto = '';
        this.opticaForm.get('provincia')?.setValue('');
      }
    });
  }

  // Helper para acceder a los controles del formulario desde el template
  get f() {
    return this.opticaForm.controls;
  }

  // Verificar si un campo tiene errores y ha sido tocado
  hasError(fieldName: string): boolean {
    const field = this.opticaForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  // Verificar si un campo es válido y ha sido tocado
  isValid(fieldName: string): boolean {
    const field = this.opticaForm.get(fieldName);
    return !!(field && field.valid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.opticaForm.valid) {
      this.mostrarModalFinal = true;
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.opticaForm.controls).forEach(key => {
        this.opticaForm.get(key)?.markAsTouched();
      });
    }
  }

  cerrarModal(): void {
    this.mostrarModalFinal = false;
  }

  get datosFormulario() {
    return this.opticaForm.getRawValue();
  }
}
