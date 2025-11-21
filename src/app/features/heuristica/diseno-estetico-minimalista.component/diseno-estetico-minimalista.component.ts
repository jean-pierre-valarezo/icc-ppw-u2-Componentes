import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-minimalismo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🎯 Minimalismo en Interfaces
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Una interfaz minimalista reduce distracciones y permite enfocarse en lo esencial.
        Aquí se muestran ambos extremos: el diseño saturado vs. un diseño limpio.
      </p>

      <!-- ====================================================== -->
      <!-- =============== EJEMPLO MALO ========================== -->
      <!-- ====================================================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <div class="p-6 max-w-3xl mx-auto bg-white rounded shadow border space-y-4">

          <h2 class="text-2xl font-bold underline italic text-red-600 mb-4">
            Panel de Usuario SUPER COMPLETO
          </h2>

          <div class="grid grid-cols-3 gap-4">

            <div class="p-4 border-4 border-red-400 bg-yellow-200 rounded-xl">
              <h3 class="font-bold text-lg text-blue-800 underline">Sección 1</h3>
              <p class="text-sm">Información irrelevante que no se necesita ahora.</p>
              <button class="mt-2 bg-green-300 border border-black px-4 py-1 rounded-full">
                Botón A
              </button>
            </div>

            <div class="p-4 border-4 border-blue-400 bg-pink-200 rounded-xl shadow-xl">
              <h3 class="font-bold text-lg text-red-700 italic">Sección 2 Importante</h3>
              <ul class="list-disc pl-4 text-sm text-purple-800">
                <li>Dato 1</li>
                <li>Dato 2</li>
                <li>Dato 3 que podría estar oculto</li>
              </ul>
              <button class="mt-2 bg-orange-300 border-4 border-purple-700 px-4 py-1 rounded-full">
                Botón B
              </button>
            </div>

            <div class="p-4 border-4 border-green-400 bg-indigo-100 rounded-xl">
              <h3 class="font-bold text-lg text-indigo-800 underline italic">Sección 3</h3>
              <p class="text-sm">Demasiada información en un espacio pequeño.</p>
              <input type="text" class="border border-black p-1 w-full mt-2" placeholder="Escriba aquí">
              <button class="mt-2 bg-red-300 px-4 py-1 rounded">
                Botón C
              </button>
            </div>

          </div>

          <div class="flex space-x-3 mt-6">
            <button class="bg-red-500 text-white px-4 py-2 rounded">Guardar</button>
            <button class="bg-blue-500 text-white px-4 py-2 rounded">Guardar Datos</button>
            <button class="bg-yellow-500 text-black px-4 py-2 rounded">Guardar Todo</button>
            <button class="bg-purple-500 text-white px-4 py-2 rounded">Guardar Formulario</button>
          </div>

        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ====================================================== -->
      <!-- =============== EJEMPLO BUENO ========================= -->
      <!-- ====================================================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <div class="p-8 max-w-3xl mx-auto bg-white rounded-xl shadow-lg border">

          <div class="mb-6">
            <h2 class="text-3xl font-bold text-gray-900 tracking-tight">
              Panel de Usuario
            </h2>
            <p class="text-gray-600 mt-1">
              Gestiona tu información de forma clara y organizada.
            </p>
          </div>

          <div class="space-y-4">

            <!-- Información básica -->
            <div class="p-6 bg-gray-50 border border-gray-200 rounded-lg">
              <h3 class="text-lg font-semibold text-gray-800">Información Básica</h3>
              <p class="text-sm text-gray-600 mt-1">
                Solo los datos relevantes aparecen aquí.
              </p>

              <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label class="text-sm text-gray-700">Nombre</label>
                  <input type="text"
                    class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Ingrese su nombre">
                </div>

                <div>
                  <label class="text-sm text-gray-700">Email</label>
                  <input type="email"
                    class="w-full mt-1 p-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="correo@ejemplo.com">
                </div>
              </div>
            </div>

            <!-- Opciones avanzadas -->
            <div class="border border-gray-200 rounded-lg">

              <button
                (click)="toggleAvanzado()"
                class="w-full text-left px-4 py-3 bg-white hover:bg-gray-50 flex justify-between items-center">
                <span class="font-medium text-gray-800">Opciones Avanzadas</span>
                <span class="text-xl">{{ avanzado() ? '−' : '+' }}</span>
              </button>

              @if (avanzado()) {
                <div class="p-4 bg-gray-50 border-t border-gray-200 space-y-3">

                  <div>
                    <label class="text-sm text-gray-700">Tema</label>
                    <select class="w-full mt-1 p-2 border rounded-lg">
                      <option>Claro</option>
                      <option>Oscuro</option>
                    </select>
                  </div>

                  <div>
                    <label class="text-sm text-gray-700">Notificaciones</label>
                    <select class="w-full mt-1 p-2 border rounded-lg">
                      <option>Activadas</option>
                      <option>Desactivadas</option>
                    </select>
                  </div>

                </div>
              }

            </div>

          </div>

          <div class="mt-8">
            <button
              class="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Guardar Cambios
            </button>
          </div>

        </div>
      </section>

    </div>
  `
})
export class MinimalismoComponent {
  avanzado = signal(false);

  toggleAvanzado() {
    this.avanzado.update(v => !v);
  }
}
