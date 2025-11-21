import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ayuda',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🆘 Ayuda en la Interfaz: Malo vs Bueno
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-14">
        Una buena interfaz no solo muestra ayuda: la hace útil, clara y accesible.
      </p>

      <!-- ===================================================== -->
      <!-- ======================= MALO ========================= -->
      <!-- ===================================================== -->
      <section class="mb-20">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <div class="max-w-lg mx-auto p-6 bg-white rounded shadow border">
          <h3 class="text-xl font-semibold mb-4">Subir Documento</h3>

          <input 
            type="file"
            class="w-full p-2 border rounded mb-4"
          />

          <button class="w-full bg-blue-500 text-white p-3 rounded">
            Subir
          </button>

          <div class="mt-6 text-sm text-gray-500">
            Para más información, consulte el Manual V3.2, Sección 9.4.21.
          </div>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================================================== -->
      <!-- ======================= BUENO ======================== -->
      <!-- ===================================================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <div class="max-w-3xl mx-auto p-8 bg-white rounded-xl shadow-lg border">

          <div class="mb-6">
            <h2 class="text-3xl font-bold text-gray-900 tracking-tight">
              Subir Documento
            </h2>
            <p class="text-gray-600 mt-1">
              Selecciona un archivo y revisa la ayuda contextual si lo necesitas.
            </p>
          </div>

          <input 
            type="file"
            (change)="validarArchivo($event)"
            class="w-full p-3 border rounded-lg mb-4"
          />

          <!-- Estado del archivo -->
          @if (estado() === 'error-tipo') {
            <div class="p-3 bg-red-50 border border-red-200 text-red-700 rounded mb-4">
              Solo se permiten archivos PDF o DOCX.
            </div>
          }

          @if (estado() === 'error-peso') {
            <div class="p-3 bg-yellow-50 border border-yellow-200 text-yellow-700 rounded mb-4">
              El archivo supera el tamaño máximo permitido (10 MB).
            </div>
          }

          <!-- Botón -->
          <button
            [disabled]="!archivoValido()"
            class="w-full py-3 rounded-lg font-semibold transition-colors"
            [ngClass]="{
              'bg-blue-600 text-white hover:bg-blue-700': archivoValido(),
              'bg-gray-300 text-gray-500 cursor-not-allowed': !archivoValido()
            }">
            Subir Archivo
          </button>

          <!-- Ayuda contextual -->
          <div class="mt-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
            <div class="flex items-center justify-between">
              <h3 class="font-semibold text-gray-800 text-lg">Ayuda y Documentación</h3>

              <button 
                (click)="toggleAyuda()"
                class="text-sm text-blue-600 hover:underline">
                {{ ayudaVisible() ? 'Ocultar' : 'Mostrar' }}
              </button>
            </div>

            @if (ayudaVisible()) {
              <div class="mt-4 space-y-6">

                <!-- Paso a paso -->
                <div>
                  <h4 class="font-semibold text-gray-800">Cómo subir tu archivo</h4>
                  <ol class="ml-6 list-decimal text-sm text-gray-700 mt-2 space-y-1">
                    <li>Haz clic en el cuadro para seleccionar un archivo.</li>
                    <li>Debe ser PDF o DOCX.</li>
                    <li>Máximo permitido: 10 MB.</li>
                    <li>Haz clic en “Subir Archivo”.</li>
                  </ol>
                </div>

                <!-- FAQs -->
                <div>
                  <h4 class="font-semibold text-gray-800">Preguntas Frecuentes</h4>
                  <div class="mt-2 space-y-3">

                    <div class="p-3 bg-white border rounded">
                      <p class="font-medium text-gray-800">¿Qué formatos se permiten?</p>
                      <p class="text-sm text-gray-700">PDF y DOCX.</p>
                    </div>

                    <div class="p-3 bg-white border rounded">
                      <p class="font-medium text-gray-800">¿Cuál es el tamaño máximo?</p>
                      <p class="text-sm text-gray-700">10 MB.</p>
                    </div>

                    <div class="p-3 bg-white border rounded">
                      <p class="font-medium text-gray-800">¿Qué hago si el archivo no carga?</p>
                      <p class="text-sm text-gray-700">
                        Revisa tu conexión, intenta otro navegador o contacta a soporte.
                      </p>
                    </div>

                  </div>
                </div>

                <div class="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <p class="text-sm text-blue-900">
                    ¿Aún necesitas ayuda? Escríbenos a soporte@ejemplo.com
                  </p>
                </div>

              </div>
            }
          </div>

        </div>
      </section>

    </div>
  `
})
export class AyudaComponent {

  estado = signal<'ok' | 'error-tipo' | 'error-peso' | 'neutral'>('neutral');
  archivoValido = signal(false);
  ayudaVisible = signal(false);

  toggleAyuda() {
    this.ayudaVisible.update(v => !v);
  }

  validarArchivo(event: any) {
    const file = event.target.files?.[0];

    if (!file) {
      this.estado.set('neutral');
      this.archivoValido.set(false);
      return;
    }

    // Validar tipo
    const esTipoValido =
      file.type === 'application/pdf' ||
      file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (!esTipoValido) {
      this.estado.set('error-tipo');
      this.archivoValido.set(false);
      return;
    }

    // Validar peso
    if (file.size > 10 * 1024 * 1024) {
      this.estado.set('error-peso');
      this.archivoValido.set(false);
      return;
    }

    this.estado.set('ok');
    this.archivoValido.set(true);
  }
}
