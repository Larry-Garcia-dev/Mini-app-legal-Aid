
// blank/pages/planes/planes.js
Page({
  data: {
    // Variable para controlar la selección del período
    selectedPeriod: 'Mensual', // 'Mensual' o 'Anual'
    // Puedes tener los datos de los planes aquí
    plans: [
      {
        name: 'Legal Aid Plus',
        price: '$49.900 + IVA'
      },
      {
        name: 'Legal Aid Premium',
        price: '$69.900 + IVA'
      },
      {
        name: 'Legal Aid Gold',
        price: '$99.900 + IVA' // Ejemplo de precio
      }
    ]
  },

  onLoad() {
    console.log("Página de Planes cargada.");
  },

  // Función para manejar el cambio de período
  selectPeriod(event) {
    const period = event.target.dataset.period;
    this.setData({
      selectedPeriod: period
    });
  },

  // Función para manejar el botón de continuar
  onContinueTap() {
    // Lógica para continuar. Aquí podrías redirigir a una página de pago.
    my.showToast({
      content: 'Continuar con el plan seleccionado.',
      type: 'success',
      duration: 2000
    });
    // Por ejemplo, podrías navegar a una página de pago:
    // my.navigateTo({ url: '/pages/pago/pago' });
  }
});