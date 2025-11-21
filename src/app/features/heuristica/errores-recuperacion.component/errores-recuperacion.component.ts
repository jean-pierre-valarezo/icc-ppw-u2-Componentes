import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-errores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        ⚠️ Manejo de Errores: Malo vs Bueno
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-14">
        Una buena interfaz no solo muestra el error, sino que también ayuda al usuario a solucionarlo.
      </p>

      <!-- ===================================================== -->
      <!-- ======================= MALO ========================= -->
      <!-- ===================================================== -->
      <section class="mb-20">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <div class="max-w-md mx-auto p-6 bg-white rounded shadow border">

          <h3 class="text-xl font-semibold mb-4">Inicio de Sesión</h3>

          <input 
            type="text"
            placeholder="Usuario"
            [(ngModel)]="userBad"
            class="w-full p-2 border rounded mb-4">

          <input 
            type="password"
            placeholder="Contraseña"
            [(ngModel)]="passBad"
            class="w-full p-2 border rounded mb-4">

          <button 
            (click)="loginMalo()"
            class="w-full bg-blue-500 text-white p-2 rounded">
            Ingresar
          </button>

          @if (errorBad()) {
            <div class="mt-4 p-3 bg-red-200 text-red-900 rounded">  
              ERROR 401: BAD CREDENTIALS
            </div>
          }
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================================================== -->
      <!-- ======================= BUENO ======================== -->
      <!-- ===================================================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <div class="max-w-md mx-auto p-8 bg-white rounded-xl shadow-lg border">

          <div class="mb-6">
            <h2 class="text-3xl font-bold text-gray-900">Inicio de Sesión</h2>
            <p class="text-gray-600 text-sm mt-1">
              Ingresa tus credenciales para continuar.
            </p>
          </div>

          <!-- Usuario -->
          <div class="mb-4">
            <label class="text-sm text-gray-700">Usuario</label>
            <input 
              type="text"
              [(ngModel)]="userGood"
              (input)="validarUsuario()"
              class="w-full p-3 rounded-lg border-2 transition-all"
              [ngClass]="{
                'border-gray-300': estadoUsuario() === 'neutral',
                'border-red-500 bg-red-50': estadoUsuario() === 'error',
                'border-green-500 bg-green-50': estadoUsuario() === 'ok'
              }"
              placeholder="tu_usuario">

            @if (estadoUsuario() === 'error') {
              <p class="text-sm text-red-600 mt-1">
                El usuario debe tener al menos 3 caracteres.
              </p>
            }
          </div>

          <!-- Contraseña -->
          <div class="mb-4 relative">
            <label class="text-sm text-gray-700">Contraseña</label>
            <input 
              [type]="showPass() ? 'text' : 'password'"
              [(ngModel)]="passGood"
              class="w-full p-3 rounded-lg border-2 border-gray-300 focus:ring-2 focus:ring-blue-500"
              placeholder="Escribe tu contraseña">

            <button 
              (click)="togglePass()"
              class="absolute right-3 top-10 text-gray-600 hover:text-gray-800">
              {{ showPass() ? 'Ocultar' : 'Ver' }}
            </button>
          </div>

          <button 
            (click)="loginBueno()"
            class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors">
            Ingresar
          </button>

          @if (errorGood()) {
            <div class="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">

              <div class="flex items-start space-x-3">
                <span class="text-2xl">⚠️</span>

                <div>
                  <p class="font-semibold text-red-800">No pudimos iniciar sesión</p>

                  <p class="text-sm text-red-700 mt-1">
                    Verifica tu usuario y contraseña. Asegúrate de que estén escritos correctamente.
                  </p>

                  <ul class="list-disc ml-5 text-sm text-red-700 mt-2 space-y-1">
                    <li>Comprueba que no haya espacios al inicio o final.</li>
                    <li>Revisa si tienes el bloqueo de mayúsculas activado.</li>
                    <li>Puedes restaurar tu contraseña si la olvidaste.</li>
                  </ul>

                  <div class="flex space-x-3 mt-4">
                    <button 
                      (click)="reintentar()"
                      class="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200">
                      Reintentar
                    </button>

                    <button class="px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200">
                      Recuperar Cuenta
                    </button>
                  </div>

                </div>
              </div>

            </div>
          }

        </div>
      </section>

    </div>
  `
})
export class ErroresComponent {

  // ------------------- MALO -------------------
  userBad = '';
  passBad = '';
  errorBad = signal(false);

  loginMalo() {
    this.errorBad.set(true);
    console.error('ERROR 401 - BAD CREDENTIALS');
  }

  // ------------------- BUENO -------------------
  userGood = '';
  passGood = '';

  errorGood = signal(false);
  showPass = signal(false);

  estadoUsuario = signal<'neutral' | 'error' | 'ok'>('neutral');

  validarUsuario() {
    if (this.userGood.length === 0) {
      this.estadoUsuario.set('neutral');
    } else if (this.userGood.length < 3) {
      this.estadoUsuario.set('error');
    } else {
      this.estadoUsuario.set('ok');
    }
  }

  togglePass() {
    this.showPass.update(v => !v);
  }

  loginBueno() {
    if (this.userGood !== 'admin' || this.passGood !== '1234') {
      this.errorGood.set(true);
    } else {
      alert('Inicio de sesión exitoso');
      this.errorGood.set(false);
    }
  }

  reintentar() {
    this.errorGood.set(false);
  }
}
