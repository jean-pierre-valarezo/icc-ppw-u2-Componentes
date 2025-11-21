import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reconocimiento-recordar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-gray-50 py-10 px-6">

      <h1 class="text-3xl font-bold text-center mb-10 text-gray-800">
        🔍 Reconocimiento vs Recordar
      </h1>

      <p class="text-center text-gray-600 max-w-2xl mx-auto mb-12">
        Una buena interfaz reduce la carga cognitiva permitiendo seleccionar opciones visibles 
        en lugar de recordar códigos, nombres o parámetros de memoria.
      </p>

      <!-- ====================== EJEMPLO MALO ===================== -->
      <section class="mb-16">
        <h2 class="text-2xl font-semibold text-red-600 mb-4">❌ Ejemplo Malo</h2>

        <div class="p-6 max-w-md mx-auto bg-white rounded shadow">
          <h3 class="text-xl mb-4">Configurar Pizza</h3>

          <form>
            <div class="mb-4">
              <label class="font-medium">Tamaño (S, M, L, XL):</label>
              <input type="text" [(ngModel)]="badSize" name="badSize" class="w-full p-2 border rounded">
            </div>

            <div class="mb-4">
              <label class="font-medium">Masa (TH, TK, ST):</label>
              <input type="text" [(ngModel)]="badCrust" name="badCrust" class="w-full p-2 border rounded">
            </div>

            <div class="mb-4">
              <label class="font-medium">Ingredientes:</label>
              <textarea [(ngModel)]="badToppings" name="badToppings" class="w-full p-2 border rounded h-20"
                placeholder="Ej: pepperoni, mushrooms, olives..."></textarea>
            </div>

            <button type="submit" class="w-full bg-blue-500 text-white p-2 rounded">
              Ordenar Pizza
            </button>
          </form>
        </div>
      </section>

      <hr class="my-10 border-gray-300">

      <!-- ====================== EJEMPLO BUENO ===================== -->
      <section>
        <h2 class="text-2xl font-semibold text-green-600 mb-4">✅ Ejemplo Bueno</h2>

        <div class="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-lg border">

          <!-- Título -->
          <div class="flex items-center mb-6">
            <span class="text-2xl mr-3">🍕</span>
            <h3 class="text-xl font-semibold">Configurar tu Pizza</h3>
          </div>

          <!-- Tamaño -->
          <div class="mb-6">
            <h3 class="text-lg font-medium mb-3">Tamaño</h3>
            <div class="grid grid-cols-4 gap-3">
              @for (sizeOption of sizeOptions; track sizeOption.value) {
                <button
                  (click)="selectSize(sizeOption.value)"
                  class="flex flex-col items-center p-4 border-2 rounded-lg transition-all"
                  [ngClass]="{
                    'border-blue-500 bg-blue-50': selectedSize() === sizeOption.value,
                    'border-gray-200 hover:border-gray-300': selectedSize() !== sizeOption.value
                  }">

                  <span class="text-2xl mb-2">{{ sizeOption.icon }}</span>
                  <span class="font-medium">{{ sizeOption.name }}</span>
                  <span class="text-sm text-gray-600">$ {{ sizeOption.price }}</span>

                </button>
              }
            </div>
          </div>

          <!-- Masa -->
          <div class="mb-6">
            <h3 class="text-lg font-medium mb-3">Tipo de Masa</h3>
            <div class="grid grid-cols-3 gap-3">
              @for (crustOption of crustOptions; track crustOption.value) {
                <button
                  (click)="selectCrust(crustOption.value)"
                  class="flex flex-col items-center p-4 border-2 rounded-lg transition-all"
                  [ngClass]="{
                    'border-blue-500 bg-blue-50': selectedCrust() === crustOption.value,
                    'border-gray-200 hover:border-gray-300': selectedCrust() !== crustOption.value
                  }">

                  <span class="text-2xl mb-2">{{ crustOption.icon }}</span>
                  <span class="font-medium">{{ crustOption.name }}</span>
                  <span class="text-sm text-gray-600 text-center">{{ crustOption.description }}</span>

                </button>
              }
            </div>
          </div>

          <!-- Ingredientes -->
          <div class="mb-6">
            <h3 class="text-lg font-medium mb-3">
              Ingredientes 
              <span class="text-sm text-gray-600">({{ selectedToppings().length }} seleccionados)</span>
            </h3>

            <div class="grid grid-cols-3 md:grid-cols-4 gap-3">
              @for (topping of toppingOptions; track topping.value) {
                <button
                  (click)="toggleTopping(topping.value)"
                  class="flex flex-col items-center p-3 border-2 rounded-lg transition-all relative"
                  [ngClass]="{
                    'border-green-500 bg-green-50': isSelected(topping.value),
                    'border-gray-200 hover:border-gray-300': !isSelected(topping.value)
                  }">

                  @if (isSelected(topping.value)) {
                    <div class="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <span class="text-white text-xs">✓</span>
                    </div>
                  }

                  <span class="text-xl mb-1">{{ topping.icon }}</span>
                  <span class="text-xs font-medium text-center">{{ topping.name }}</span>
                  <span class="text-xs text-gray-600">+ {{ '$' + topping.price }}</span>

                </button>
              }
            </div>
          </div>

          <!-- Resumen -->
          <div class="bg-gray-50 p-4 rounded-lg mb-6">
            <h4 class="font-semibold mb-2">Resumen de tu Pizza:</h4>

            <div class="text-sm space-y-1">

              <div class="flex justify-between">
                <span>Tamaño:</span>
                <span>{{ getSelectedSizeName() }}</span>
              </div>

              <div class="flex justify-between">
                <span>Masa:</span>
                <span>{{ getSelectedCrustName() }}</span>
              </div>

              @if (selectedToppings().length > 0) {
                <div class="flex justify-between">
                  <span>Ingredientes ({{ selectedToppings().length }}):</span>
                  <span>{{ '$' + getToppingsPrice() }}</span>
                </div>

                <div class="ml-4 text-xs text-gray-600">
                  {{ getSelectedToppingsNames() }}
                </div>
              }

              <hr class="border-gray-300 my-2">

              <div class="flex justify-between font-semibold">
                <span>Total:</span>
                <span>{{ '$' + getTotal() }}</span>
              </div>

            </div>
          </div>

          <button
            [disabled]="!canOrder()"
            class="w-full py-3 px-6 rounded-lg font-semibold transition-colors"
            [ngClass]="{
              'bg-green-600 hover:bg-green-700 text-white': canOrder(),
              'bg-gray-300 text-gray-500 cursor-not-allowed': !canOrder()
            }">
            🛒 Agregar al Carrito - {{ '$' + getTotal() }}
          </button>

        </div>

      </section>
    </div>
  `
})
export class ReconocimientoRecordarComponent {

  badSize = '';
  badCrust = '';
  badToppings = '';

  selectedSize = signal('');
  selectedCrust = signal('');
  selectedToppings = signal<string[]>([]);

  sizeOptions = [
    { value: 'small', name: 'Personal', icon: '🍕', price: '8.99' },
    { value: 'medium', name: 'Mediana', icon: '🍕', price: '12.99' },
    { value: 'large', name: 'Grande', icon: '🍕', price: '15.99' },
    { value: 'xlarge', name: 'Familiar', icon: '🍕', price: '18.99' }
  ];

  crustOptions = [
    { value: 'thin', name: 'Delgada', icon: '🥖', description: 'Crujiente y ligera' },
    { value: 'thick', name: 'Gruesa', icon: '🍞', description: 'Suave y esponjosa' },
    { value: 'stuffed', name: 'Rellena', icon: '🧀', description: 'Con queso en el borde' }
  ];

  toppingOptions = [
    { value: 'pepperoni', name: 'Pepperoni', icon: '🍕', price: '1.50' },
    { value: 'mushrooms', name: 'Champiñones', icon: '🍄', price: '1.00' },
    { value: 'olives', name: 'Aceitunas', icon: '🫒', price: '1.00' },
    { value: 'peppers', name: 'Pimientos', icon: '🌶️', price: '1.00' },
    { value: 'onions', name: 'Cebollas', icon: '🧅', price: '0.75' },
    { value: 'tomatoes', name: 'Tomates', icon: '🍅', price: '1.00' },
    { value: 'cheese', name: 'Queso Extra', icon: '🧀', price: '2.00' },
    { value: 'ham', name: 'Jamón', icon: '🥓', price: '2.00' }
  ];

  selectSize(size: string) {
    this.selectedSize.set(size);
  }

  selectCrust(crust: string) {
    this.selectedCrust.set(crust);
  }

  toggleTopping(topping: string) {
    const curr = this.selectedToppings();
    this.selectedToppings.set(
      curr.includes(topping)
        ? curr.filter(t => t !== topping)
        : [...curr, topping]
    );
  }

  isSelected(topping: string) {
    return this.selectedToppings().includes(topping);
  }

  getSelectedSizeName() {
    return this.sizeOptions.find(s => s.value === this.selectedSize())?.name ?? '';
  }

  getSelectedCrustName() {
    return this.crustOptions.find(c => c.value === this.selectedCrust())?.name ?? '';
  }

  getSelectedToppingsNames() {
    return this.selectedToppings()
      .map(t => this.toppingOptions.find(o => o.value === t)?.name)
      .join(', ');
  }

  getToppingsPrice() {
    return this.selectedToppings().reduce((acc, t) => {
      const item = this.toppingOptions.find(o => o.value === t);
      return acc + (item ? parseFloat(item.price) : 0);
    }, 0).toFixed(2);
  }

  getTotal() {
    const sizePrice = parseFloat(
      this.sizeOptions.find(s => s.value === this.selectedSize())?.price || '0'
    );
    const toppingsPrice = parseFloat(this.getToppingsPrice());
    return (sizePrice + toppingsPrice).toFixed(2);
  }

  canOrder() {
    return this.selectedSize() !== '' && this.selectedCrust() !== '';
  }
}
