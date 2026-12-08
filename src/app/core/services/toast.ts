import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

/** Avisos flotantes: verde para éxito, rojo para error (estilos en styles.scss) */
@Injectable({ providedIn: 'root' })
export class Toast {
  private readonly snack = inject(MatSnackBar);

  exito(mensaje: string) {
    this.snack.open(mensaje, 'OK', { duration: 3000, panelClass: 'toast-exito', horizontalPosition: 'end', verticalPosition: 'top' });
  }

  error(mensaje: string) {
    this.snack.open(mensaje, 'Cerrar', { duration: 5000, panelClass: 'toast-error', horizontalPosition: 'end', verticalPosition: 'top', politeness: 'assertive' });
  }
}
