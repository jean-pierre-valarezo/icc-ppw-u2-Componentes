import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consistencia-estandares',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        📏 Consistencia y Estándares
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        La consistencia visual, textual y funcional permite que el usuario reconozca acciones,
        anticipe comportamientos y aprenda más rápido el sistema. Una interfaz inconsistente
        genera confusión y aumenta la carga cognitiva.
      </p>

      <!-- ===================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <p class="text-gray-600 mb-4">
          Aquí los botones que realizan la misma acción (guardar) usan estilos distintos,
          tamaños distintos, iconos diferentes y palabras inconsistentes.
        </p>

        <div class="p-6 max-w-2xl mx-auto bg-white rounded shadow">
          <h3 class="text-xl mb-4">Panel de Control</h3>

          <div class="space-y-4">

            <button class="bg-red-500 text-white px-6 py-2 rounded-full">
              GUARDAR PERFIL
            </button>

            <button class="border-2 border-blue-500 text-blue-500 px-4 py-3 rounded-none text-sm">
              Guardar Configuración
            </button>

            <button class="bg-gradient-to-r from-green-400 to-blue-500 text-white px-8 py-1 rounded-lg uppercase text-xs">
              💾 GUARDAR DATOS
            </button>

            <button class="bg-yellow-300 text-black px-3 py-4 rounded-sm normal-case">
              Guardar cambios
            </button>
          </div>

          <div class="mt-8 grid grid-cols-2 gap-4">

            <div class="p-4 border text-center">
              <span class="text-2xl">🗑️</span>
              <p>Eliminar Usuario</p>
            </div>

            <div class="p-4 border text-center">
              <span class="text-2xl">❌</span>
              <p>Borrar Archivo</p>
            </div>

            <div class="p-4 border text-center">
              <span class="text-2xl">🚫</span>
              <p>Quitar Elemento</p>
            </div>

            <div class="p-4 border text-center">
              <span class="text-2xl">💀</span>
              <p>Destruir Datos</p>
            </div>

          </div>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <p class="text-gray-600 mb-4">
          Aquí todas las acciones de “Guardar” usan los mismos colores, tamaños, iconos,
          jerarquía visual y comportamiento. Las acciones destructivas siguen también
          un patrón consistente, lo que reduce errores y mejora la experiencia.
        </p>

        <div class="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-lg border">

          <div class="flex items-center mb-6">
            <span class="text-2xl mr-3">⚙️</span>
            <h3 class="text-xl font-semibold">Panel de Control</h3>
          </div>

          <div class="space-y-3">
            <h3 class="text-lg font-medium mb-3">Acciones de Guardar</h3>

            <button class="flex items-center w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <span class="mr-3">💾</span>
              Guardar Perfil
            </button>

            <button class="flex items-center w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <span class="mr-3">💾</span>
              Guardar Configuración
            </button>

            <button class="flex items-center w-full px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
              <span class="mr-3">💾</span>
              Guardar Datos
            </button>
          </div>

          <div class="mt-10 grid grid-cols-2 gap-4">
            <h3 class="col-span-2 text-lg font-medium mb-3">Acciones de Eliminación</h3>

            <button class="flex flex-col items-center p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-lg transition-colors">
              <span class="text-2xl mb-2">🗑️</span>
              <span class="text-red-700 font-medium">Eliminar Usuario</span>
            </button>

            <button class="flex flex-col items-center p-4 bg-red-50 hover:bg-red-100 border-2 border-red-200 rounded-lg transition-colors">
              <span class="text-2xl mb-2">🗑️</span>
              <span class="text-red-700 font-medium">Eliminar Archivo</span>
            </button>
          </div>

        </div>
      </section>

    </div>
  `
})
export class ConsistenciaEstandaresComponent {}
