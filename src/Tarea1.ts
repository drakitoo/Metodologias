class CuentaBancaria {
  // atributo privado con tipo
  private saldo: number;

  constructor() {
    this.saldo = 0;
  }

  depositar(monto: number): void {
    if (monto > 0) {
      this.saldo += monto;
      console.log(`Depósito exitoso: +$${monto}`);
    } else {
      console.log("El monto debe ser mayor a 0.");
    }
  }

  mostrarSaldo(): void {
    console.log(`Saldo actual: $${this.saldo}`);
  }
}

// Ejemplo de uso:
const cuenta = new CuentaBancaria();
cuenta.depositar(200);
cuenta.mostrarSaldo();

// Esto NO funciona porque saldo es privado:
// console.log(cuenta.saldo);  // ❌ Error en TS
