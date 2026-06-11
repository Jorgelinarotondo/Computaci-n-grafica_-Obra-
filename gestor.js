class GestorSenial {

  constructor(f) {
    this.filtrada = 0;
    this.f = f;
  }

  actualizar(entrada) {

    this.filtrada =
      this.filtrada * this.f +
      entrada * (1 - this.f);

    this.filtrada =
      constrain(this.filtrada, 0, 1);
  }
}
