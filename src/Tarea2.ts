class Animal {
  sonar() {
    console.log("El animal hace un sonido.");
  }
}

class Perro extends Animal {
  sonar() {
    console.log("El perro ladra: ¡Guau guau!");
  }
}

class Gato extends Animal {
  sonar() {
    console.log("El gato maúlla: ¡Miau!");
  }
}

// Ejemplo de uso:
const animales = [new Animal(), new Perro(), new Gato()];

animales.forEach(a => a.sonar());
