import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mundo-real',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🌍 Correspondencia con el Mundo Real
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        La interfaz debe hablar el lenguaje del usuario, usar metáforas del mundo real
        y evitar terminología técnica que confunda.
      </p>

      <!-- ===================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <p class="text-gray-600 mb-4">
          La interfaz usa términos técnicos desconocidos para el usuario común.
          El sistema está hablando el “lenguaje de máquina”, no el del usuario.
        </p>

        <div class="p-6 max-w-lg mx-auto bg-white rounded shadow">
          <h3 class="text-xl mb-4">Sistema de Archivos</h3>
          
          <div class="space-y-3">
            <button class="block w-full p-3 bg-gray-200 text-left rounded"
                    (click)="executeBad('init_fs')">
              Inicializar Sistema de Archivos (init_fs)
            </button>

            <button class="block w-full p-3 bg-gray-200 text-left rounded"
                    (click)="executeBad('create_node')">
              Crear Nodo de Directorio (create_node)
            </button>

            <button class="block w-full p-3 bg-gray-200 text-left rounded"
                    (click)="executeBad('alloc_mem')">
              Asignar Memoria de Buffer (alloc_mem)
            </button>

            <button class="block w-full p-3 bg-gray-200 text-left rounded"
                    (click)="executeBad('persist_data')">
              Persistir Datos en Storage (persist_data)
            </button>
          </div>

          <div class="mt-4 p-3 bg-gray-100 rounded">
            <p class="text-sm">Output: {{ lastBad() }}</p>
          </div>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <p class="text-gray-600 mb-4">
          Ahora se usan conceptos del mundo real: escritorio, carpetas, papelera, guardar...
          El usuario entiende de inmediato qué hace cada acción.
        </p>

        <div class="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-lg border">

          <div class="flex items-center mb-6">
            <span class="text-2xl mr-3">🗂️</span>
            <h3 class="text-xl font-semibold">Mi Escritorio</h3>
          </div>

          <div class="space-y-3">

            <button 
              class="flex items-center w-full p-4 bg-blue-50 hover:bg-blue-100 text-left rounded-lg border border-blue-200 transition-colors"
              (click)="executeGood('Abriste tu escritorio')">
              <span class="text-2xl mr-4">🖥️</span>
              <div>
                <div class="font-medium">Abrir Escritorio</div>
                <div class="text-sm text-gray-600">Ver todas tus carpetas</div>
              </div>
            </button>

            <button 
              class="flex items-center w-full p-4 bg-green-50 hover:bg-green-100 text-left rounded-lg border border-green-200 transition-colors"
              (click)="executeGood('Se creó una nueva carpeta')">
              <span class="text-2xl mr-4">📁</span>
              <div>
                <div class="font-medium">Nueva Carpeta</div>
                <div class="text-sm text-gray-600">Organizar archivos</div>
              </div>
            </button>

            <button 
              class="flex items-center w-full p-4 bg-yellow-50 hover:bg-yellow-100 text-left rounded-lg border border-yellow-200 transition-colors"
              (click)="executeGood('Archivos copiados al portapapeles')">
              <span class="text-2xl mr-4">📋</span>
              <div>
                <div class="font-medium">Copiar</div>
                <div class="text-sm text-gray-600">Copiar archivos</div>
              </div>
            </button>

            <button 
              class="flex items-center w-full p-4 bg-purple-50 hover:bg-purple-100 text-left rounded-lg border border-purple-200 transition-colors"
              (click)="executeGood('Documento guardado con éxito')">
              <span class="text-2xl mr-4">💾</span>
              <div>
                <div class="font-medium">Guardar</div>
                <div class="text-sm text-gray-600">Guardar el documento</div>
              </div>
            </button>

            <button 
              class="flex items-center w-full p-4 bg-red-50 hover:bg-red-100 text-left rounded-lg border border-red-200 transition-colors"
              (click)="executeGood('Archivo movido a la papelera')">
              <span class="text-2xl mr-4">🗑️</span>
              <div>
                <div class="font-medium">Eliminar</div>
                <div class="text-sm text-gray-600">Enviar a la papelera</div>
              </div>
            </button>

          </div>

          @if (lastGood()) {
            <div class="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div class="flex items-center">
                <span class="text-xl mr-3">✅</span>
                <div>
                  <div class="font-medium text-blue-900">¡Listo!</div>
                  <div class="text-sm text-blue-700">{{ lastGood() }}</div>
                </div>
              </div>
            </div>
          }
        </div>
      </section>

    </div>
  `
})
export class MundoRealComponent {

  // Ejemplo malo
  lastBad = signal('');

  executeBad(op: string) {
    this.lastBad.set(`Ejecutado: ${op}`);
  }

  // Ejemplo bueno
  lastGood = signal('');

  executeGood(action: string) {
    this.lastGood.set(action);
  }
}
