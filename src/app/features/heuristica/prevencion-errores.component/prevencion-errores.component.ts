import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-prevencion-errores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🚧 Prevención de Errores
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        La mejor interfaz evita que los errores ocurran antes de que el usuario cometa
        acciones peligrosas o irreversibles. Las validaciones deben anticiparse, no corregir tarde.
      </p>

      <!-- ===================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <p class="text-gray-600 mb-4">
          El sistema no valida nada: permite cuentas incorrectas, montos inválidos y
          procesos críticos sin confirmación.
        </p>

        <div class="p-6 max-w-md mx-auto bg-white rounded shadow">

          <h3 class="text-xl mb-4">Transferencia Bancaria</h3>

          <form (ngSubmit)="transferBad()">

            <input
              type="text"
              [(ngModel)]="badAccount"
              name="badAccount"
              placeholder="Número de cuenta"
              class="w-full p-3 border mb-4">

            <input
              type="text"
              [(ngModel)]="badAmount"
              name="badAmount"
              placeholder="Cantidad"
              class="w-full p-3 border mb-4">

            <button
              type="submit"
              class="w-full bg-red-600 text-white p-3 rounded">
              Transferir Dinero
            </button>
          </form>

        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ===================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <p class="text-gray-600 mb-4">
          Aquí el sistema previene errores con validación en tiempo real, advertencias,
          valores restringidos, formato guiado y confirmación de seguridad.
        </p>

        <div class="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-lg border">

          <div class="flex items-center mb-6">
            <span class="text-2xl mr-3">🏦</span>
            <h3 class="text-xl font-semibold">Transferencia Bancaria</h3>
          </div>

          <form (ngSubmit)="transferGood()">

            <!-- Cuenta -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Número de Cuenta Destino
              </label>

              <input
                type="text"
                [(ngModel)]="goodAccount"
                name="goodAccount"
                maxlength="19"
                (input)="validateAccount()"
                placeholder="0000-0000-0000-0000"
                class="w-full p-3 border-2 rounded-lg transition-colors"
                [ngClass]="{
                  'border-green-500 bg-green-50': accountValid() === true,
                  'border-red-500 bg-red-50': accountValid() === false,
                  'border-gray-300': accountValid() === null
                }">

              @if (accountValid() === false) {
                <p class="mt-2 flex items-center text-red-600 text-sm">
                  <span class="mr-2">⚠️</span>
                  El número de cuenta debe tener 16 dígitos
                </p>
              }
            </div>

            <!-- Monto -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Monto a Transferir
              </label>

              <div class="relative">
                <span class="absolute left-3 top-3 text-gray-500">$</span>

                <input
                  type="number"
                  [(ngModel)]="goodAmount"
                  name="goodAmount"
                  placeholder="0.00"
                  (input)="validateAmount()"
                  min="0.01"
                  max="10000"
                  step="0.01"
                  class="w-full p-3 pl-8 border-2 rounded-lg">
              </div>

              @if (goodAmount > 5000) {
                <div class="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div class="flex items-center text-yellow-800 text-sm">
                    <span class="mr-2">🚨</span>
                    <strong>Monto Alto:</strong> Requiere confirmación adicional.
                  </div>
                </div>
              }
            </div>

            <!-- Botón -->
            <button
              type="submit"
              [disabled]="!readyToTransfer() || processing()"
              class="w-full p-4 rounded-lg font-semibold transition-all duration-200"
              [ngClass]="{
                'bg-blue-600 hover:bg-blue-700 text-white': readyToTransfer() && !processing(),
                'bg-gray-300 text-gray-500 cursor-not-allowed': !readyToTransfer() || processing()
              }">

              @if (processing()) {
                Procesando...
              } @else {
                🔒 Confirmar Transferencia
              }
            </button>

          </form>

        </div>
      </section>

    </div>
  `
})
export class PrevencionErroresComponent {

  // --------- Malo -----------
  badAccount = '';
  badAmount = '';

  transferBad() {
    console.log('Transferencia realizada (sin validaciones)');
  }

  // --------- Bueno ----------
  goodAccount = '';
  goodAmount: number = 0;

  accountValid = signal<boolean | null>(null);
  processing = signal(false);

  validateAccount() {
    const digits = this.goodAccount.replace(/[^0-9]/g, '');

    if (digits.length <= 16) {
      this.goodAccount = digits.replace(/(.{4})/g, '$1-').replace(/-$/, '');
    }

    this.accountValid.set(digits.length === 16);
  }

  validateAmount() {}

  readyToTransfer(): boolean {
    return this.accountValid() === true && this.goodAmount > 0 && this.goodAmount <= 10000;
  }

  transferGood() {
    if (!this.readyToTransfer()) return;

    const confirmMsg =
      this.goodAmount > 5000
        ? `⚠️ Monto alto: ¿Confirmas transferir $${this.goodAmount}? Esta acción no se puede deshacer.`
        : `¿Confirmas transferir $${this.goodAmount}?`;

    if (confirm(confirmMsg)) {
      this.processing.set(true);

      setTimeout(() => {
        this.processing.set(false);
        alert('Transferencia realizada con éxito');
      }, 2000);
    }
  }
}
