import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-estado-sistema',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        👁️ Visibilidad del Estado del Sistema
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        El sistema debe mantener informados a los usuarios sobre lo que está ocurriendo,
        a través de retroalimentación clara, visible y oportuna.
      </p>

      <!-- ===================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <p class="text-gray-600 mb-4">
          El usuario no recibe ningún feedback visual de lo que está pasando:
          no hay indicadores, no hay progreso, ni confirmación.
        </p>

        <div class="p-6 max-w-md mx-auto bg-white rounded shadow">
          <h3 class="text-xl mb-4">Subir Archivo</h3>

          <input type="file" (change)="onBadFileSelect($event)" class="mb-4">

          <button 
            (click)="uploadBadFile()" 
            class="bg-blue-500 text-white px-4 py-2 rounded">
            Subir
          </button>

          <div class="mt-4">
            <p>Resultado aparecerá aquí...</p>
          </div>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <p class="text-gray-600 mb-4">
          Aquí el sistema informa en cada paso: selección, subida, progreso,
          errores y éxito final.
        </p>

        <div class="p-6 max-w-md mx-auto bg-white rounded-xl shadow-lg border">
          <div class="flex items-center mb-4">
            <span class="text-2xl mr-3">📁</span>
            <h3 class="text-xl font-semibold">Subir Archivo</h3>
          </div>

          <!-- Selector -->
          <div class="mb-4">
            <input 
              type="file" 
              (change)="onGoodFileSelect($event)" 
              class="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0 file:text-sm file:font-semibold
                     file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">

            @if (goodFile) {
              <div class="mt-2 flex items-center text-sm text-green-600">
                <span class="mr-2">✅</span>
                Archivo seleccionado: {{ goodFile.name }}
              </div>
            }
          </div>

          <!-- Botón dinámico -->
          <button 
            (click)="uploadGoodFile()" 
            [disabled]="!goodFile || isUploading()"
            class="w-full py-3 px-4 rounded-lg font-semibold transition-all duration-200 flex items-center justify-center"
            [ngClass]="{
              'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer': goodFile && !isUploading() && !uploadComplete(),
              'bg-gray-300 text-gray-500 cursor-not-allowed': !goodFile,
              'bg-orange-500 text-white cursor-not-allowed': isUploading(),
              'bg-green-500 text-white': uploadComplete()
            }">

            @if (isUploading()) {
              <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 
                      5.291A7.962 7.962 0 014 12H0c0 
                      3.042 1.135 5.824 3 7.938l3-2.647z">
                </path>
              </svg>
              Subiendo... {{ progress() }}%
            }
            @else if (uploadComplete()) {
              <span class="mr-2">✅</span>
              Archivo subido correctamente
            }
            @else {
              <span class="mr-2">📤</span>
              {{ goodFile ? 'Subir Archivo' : 'Selecciona un archivo' }}
            }
          </button>

          <!-- Barra de progreso -->
          @if (isUploading() || uploadComplete()) {
            <div class="mt-4">
              <div class="flex justify-between text-sm text-gray-600 mb-1">
                <span>Progreso de subida</span>
                <span>{{ progress() }}%</span>
              </div>

              <div class="w-full bg-gray-200 rounded-full h-2">
                <div 
                  class="h-2 rounded-full transition-all duration-300 ease-out"
                  [ngClass]="{
                    'bg-gradient-to-r from-blue-400 to-blue-600': progress() < 100,
                    'bg-gradient-to-r from-green-400 to-green-600': progress() === 100
                  }"
                  [style.width.%]="progress()">
                </div>
              </div>
            </div>
          }

          <!-- Mensaje de estado -->
          <div class="mt-4 p-3 rounded-lg" [ngClass]="{
            'bg-blue-50 border border-blue-200': status() === 'preparing',
            'bg-orange-50 border border-orange-200': status() === 'uploading', 
            'bg-green-50 border border-green-200': status() === 'completed',
            'bg-gray-50 border border-gray-200': status() === 'idle'
          }">
            <div class="flex items-center text-sm">
              <span class="mr-2">{{ getStatusIcon() }}</span>
              <span class="font-medium">{{ getStatusMessage() }}</span>
            </div>
          </div>
        </div>

      </section>

    </div>
  `
})
export class EstadoSistemaComponent {

  // ------------------ Ejemplo malo ------------------
  badFile: File | null = null;

  onBadFileSelect(event: any) {
    this.badFile = event.target.files[0];
  }

  uploadBadFile() {
    if (!this.badFile) return;
    setTimeout(() => console.log("Archivo subido (sin feedback)"), 3000);
  }

  // ------------------ Ejemplo bueno ------------------
  goodFile: File | null = null;
  isUploading = signal(false);
  uploadComplete = signal(false);
  progress = signal(0);
  status = signal<'idle' | 'preparing' | 'uploading' | 'completed'>('idle');

  onGoodFileSelect(event: any) {
    this.goodFile = event.target.files[0];
    if (this.goodFile) {
      this.status.set('preparing');
      this.uploadComplete.set(false);
      this.progress.set(0);
    }
  }

  uploadGoodFile() {
    if (!this.goodFile || this.isUploading()) return;

    this.isUploading.set(true);
    this.status.set('uploading');
    this.progress.set(0);

    const interval = setInterval(() => {
      const p = this.progress();
      if (p < 100) {
        const inc = Math.random() * 15 + 5;
        this.progress.set(Math.min(p + inc, 100));
      } else {
        clearInterval(interval);
        this.isUploading.set(false);
        this.uploadComplete.set(true);
        this.status.set('completed');
      }
    }, 200);
  }

  getStatusIcon() {
    const s = this.status();
    return s === 'preparing' ? '📋' :
           s === 'uploading' ? '⬆️' :
           s === 'completed' ? '✅' : '💤';
  }

  getStatusMessage() {
    const s = this.status();
    return s === 'preparing' ? 'Listo para subir' :
           s === 'uploading' ? `Subiendo... ${this.progress()}%` :
           s === 'completed' ? 'Archivo subido correctamente' :
           'Esperando selección de archivo';
  }
}
