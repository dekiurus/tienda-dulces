class ResumenTienda {
  #dulces;

  constructor(dulces) {
    this.#dulces = dulces;
  }

  getTotalStock() {
    return this.#dulces.reduce((acc, dulce) => acc + dulce.stock, 0);
  }

  getMasEconomico() {
    if (this.#dulces.length === 0) return null;
    return this.#dulces.reduce((min, dulce) =>
      dulce.precio < min.precio ? dulce : min
    );
  }

  getMasCostoso() {
    if (this.#dulces.length === 0) return null;
    return this.#dulces.reduce((max, dulce) =>
      dulce.precio > max.precio ? dulce : max
    );
  }
}

export default ResumenTienda;
