// blank/pages/index/index.js
Page({
  data: {
    title: "Legal Aid - Justicia Accesible",
    animationStarted: false,
  },

  onLoad() {
    console.log("Legal Aid Miniprogram cargado");
    this.startAnimation();
  },

  startAnimation() {
    this.setData({
      animationStarted: true,
    });
    console.log("Animación iniciada");
  },

  onStartTap() {
    my.showToast({
      content: "¡Bienvenido a Legal Aid!",
      type: "success",
      duration: 2000,
    });

    // ¡IMPORTANTE! Cambia la URL a '/pages/home/home'
    my.navigateTo({
      url: '/pages/home/home', // Redirige directamente a la página home
      success() {
        console.log('Navegación a home exitosa');
      },
      fail(e) {
        console.error('Error de navegación a home:', e);
      }
    });
  },

  onShow() {
    console.log("Página Legal Aid mostrada");
  },

  onHide() {
    console.log("Página Legal Aid oculta");
  },

  onImageLoad() {
    console.log("Logo image loaded successfully");
  },

  onImageError() {
    console.log("Error loading logo image");
    my.showToast({
      content: "Error al cargar el logo",
      type: "fail",
      duration: 2000,
    });
  },
});