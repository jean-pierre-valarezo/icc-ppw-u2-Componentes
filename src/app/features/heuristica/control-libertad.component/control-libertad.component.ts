import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-libertad',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🎮 Control y Libertad del Usuario
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        El usuario debe tener control sobre sus acciones, poder deshacer, rehacer,
        cancelar procesos y no quedar atrapado en un flujo rígido.
      </p>

      <!-- ===================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <p class="text-gray-600 mb-4">
          El usuario no tiene control: no puede cancelar la acción, no puede deshacer, 
          y queda atrapado esperando sin alternativas.
        </p>

        <div class="p-6 max-w-md mx-auto bg-white rounded shadow">
          <h3 class="text-xl mb-4">Editor de Texto</h3>

          <textarea
            [(ngModel)]="contentBad"
            class="w-full h-32 p-3 border rounded resize-none"
            placeholder="Escribe aquí..."
          ></textarea>

          <!-- Modal sin botón de cancelar -->
          @if (showModalBad()) {
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div class="bg-white p-6 rounded max-w-sm">
                <h3 class="text-lg mb-4">Procesando...</h3>
                <p class="mb-4">Por favor espera mientras guardamos tu texto.</p>

                <div class="flex justify-center">
                  <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              </div>
            </div>
          }

          <div class="mt-4">
            <button
              (click)="saveTextBad()"
              class="bg-blue-500 text-white px-4 py-2 rounded"
            >
              Guardar Texto
            </button>
          </div>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <p class="text-gray-600 mb-4">
          Aquí el usuario puede controlar el proceso: deshacer, rehacer, cancelar, 
          cerrar modal, cargar plantillas y avanzar en segundo plano.
        </p>

        <div class="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-lg border">

          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center">
              <span class="text-2xl mr-3">📝</span>
              <h3 class="text-xl font-semibold">Editor de Texto</h3>
            </div>

            <!-- Deshacer / Rehacer -->
            <div class="flex space-x-2">
              <button
                (click)="undo()"
                [disabled]="!canUndo()"
                class="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 rounded-lg border"
              >
                ↶ Deshacer
              </button>

              <button
                (click)="redo()"
                [disabled]="!canRedo()"
                class="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 disabled:bg-gray-50 disabled:text-gray-400 rounded-lg border"
              >
                ↷ Rehacer
              </button>
            </div>
          </div>

          <textarea
            [(ngModel)]="contentGood"
            (input)="onTextChange()"
            class="w-full h-40 p-4 border-2 rounded-lg resize-none focus:border-blue-500"
            placeholder="Escribe aquí..."
          ></textarea>

          <!-- Info -->
          <div class="mt-2 text-sm text-gray-600 flex justify-between">
            <span>Cambios: {{ history().length }}</span>
            <span>Posición: {{ currentIndex() + 1 }}</span>
          </div>

          <!-- Modal controlable -->
          @if (showModalGood()) {
            <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div class="bg-white p-6 rounded-xl max-w-md w-full mx-4 border">
                <div class="flex items-center justify-between mb-4">
                  <h3 class="text-lg font-semibold">Guardando Texto</h3>

                  <button
                    (click)="closeModal()"
                    class="text-gray-400 hover:text-gray-600 text-xl font-bold w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100">
                    ×
                  </button>
                </div>

                <div class="mb-4">
                  <p class="mb-2">Guardando tu documento...</p>

                  <div class="w-full bg-gray-200 rounded-full h-2">
                    <div
                      class="bg-blue-600 h-2 rounded-full transition-all"
                      [style.width.%]="saveProgress()"
                    ></div>
                  </div>

                  <p class="text-sm text-gray-600 mt-1">{{ saveProgress() }}% completado</p>
                </div>

                <div class="flex space-x-3">
                  <button
                    (click)="cancelSave()"
                    class="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg">
                    ❌ Cancelar
                  </button>

                  <button
                    (click)="saveInBackground()"
                    class="flex-1 px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg">
                    🔄 Seguir en segundo plano
                  </button>
                </div>
              </div>
            </div>
          }

          <!-- Botones -->
          <div class="mt-6 flex space-x-3">
            <button
              (click)="saveTextGood()"
              [disabled]="contentGood.length === 0"
              class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              💾 Guardar Texto
            </button>

            <button
              (click)="clearText()"
              [disabled]="contentGood.length === 0"
              class="px-6 py-3 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg"
            >
              🗑️ Limpiar
            </button>

            <button
              (click)="loadTemplate()"
              class="px-6 py-3 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg"
            >
              📄 Plantilla
            </button>
          </div>

        </div>
      </section>

    </div>
  `
})
export class ControlLibertadComponent {

  // ---- Ejemplo malo ----
  contentBad = '';
  showModalBad = signal(false);

  saveTextBad() {
    this.showModalBad.set(true);
    setTimeout(() => this.showModalBad.set(false), 5000);
  }


  // ---- Ejemplo bueno ----
  contentGood = '';
  showModalGood = signal(false);
  saveProgress = signal(0);
  history = signal<string[]>(['']);
  currentIndex = signal(0);

  onTextChange() {
    const hist = this.history().slice(0, this.currentIndex() + 1);
    hist.push(this.contentGood);
    this.history.set(hist);
    this.currentIndex.set(hist.length - 1);
  }

  canUndo() { return this.currentIndex() > 0; }
  canRedo() { return this.currentIndex() < this.history().length - 1; }

  undo() {
    if (this.canUndo()) {
      this.currentIndex.update(i => i - 1);
      this.contentGood = this.history()[this.currentIndex()];
    }
  }

  redo() {
    if (this.canRedo()) {
      this.currentIndex.update(i => i + 1);
      this.contentGood = this.history()[this.currentIndex()];
    }
  }

  saveTextGood() {
    this.showModalGood.set(true);
    this.saveProgress.set(0);

    const interval = setInterval(() => {
      const p = this.saveProgress();
      if (p < 100) this.saveProgress.set(p + 20);
      else {
        clearInterval(interval);
        setTimeout(() => this.closeModal(), 800);
      }
    }, 400);
  }

  closeModal() {
    this.showModalGood.set(false);
    this.saveProgress.set(0);
  }

  cancelSave() { this.closeModal(); }
  saveInBackground() { this.closeModal(); }

  clearText() {
    if (confirm("¿Borrar todo el texto?")) {
      this.contentGood = '';
      this.onTextChange();
    }
  }

  loadTemplate() {
    this.contentGood =
      'Plantilla de ejemplo:\n1. Introducción\n2. Desarrollo\n3. Conclusión';
    this.onTextChange();
  }
}
