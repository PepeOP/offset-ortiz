function carousel() {
  return {
    current: 0,
    images: [
      "assets/cliente1.jpg",
    ],
    next() {
      this.current = (this.current + 1) % this.images.length;
    },
    prev() {
      this.current = (this.current - 1 + this.images.length) % this.images.length;
    },
    startX: 0,

startTouch(e) {
  this.startX = e.changedTouches[0].screenX;
},

endTouch(e) {
  const endX = e.changedTouches[0].screenX;
  const diff = this.startX - endX;

  if (diff > 50) this.next();
  if (diff < -50) this.prev();
},
  }
}
function servicesModal() {
  return {
    show: false,
    current: 0,
    activeService: { items: [] },

    services: [
      {
        id: 1,
        title: "Impresión en Lona y Vinil",
        description: "Calidad superior para alta tirada.",
        items: [
          { image: "assets/cartel1.jpeg" },
          { image: "assets/cartel2.jpeg" },
          { image: "assets/cartel3.jpeg" },
          { image: "assets/cartel4.jpeg" },
        ]
      },
      {
        id: 2,
        title: "Diseño Gráfico",
        description: "Diseños que venden y conectan.",
        items: [
          { image: "assets/logos1.jpeg" },
          { image: "assets/logos2.jpeg" },
          { image: "assets/logos3.jpeg" },
          { image: "assets/logos4.jpeg" },

        ]
      },
      {
        id: 3,
        title: "Etiquetas Personalizadas",
        description: "Imprime tu marca como tú la imaginas.",
        items: [
          { image: "assets/etiquetas1.jpeg" },
        ]
      },
      {
        id: 4,
        title: "Impresión Textil",
        description: "",
        items: [
          { image: "assets/textil1.jpeg" },
          { image: "assets/textil2.jpeg" },
          { image: "assets/textil3.jpeg" },
          { image: "assets/textil4.jpeg" },
          { image: "assets/textil5.jpeg" },
          { image: "assets/textil6.jpeg" },
        ]
      },
      {
        id: 5,
        title: "Subliminados",
        description: "",
        items: [
          { image: "assets/subliminado1.jpeg" },
          { image: "assets/subliminado2.jpeg" },
          { image: "assets/subliminado3.jpeg" },
          { image: "assets/subliminado4.jpeg" },
          { image: "assets/subliminado5.jpeg" },
          { image: "assets/subliminado6.jpeg" },
          { image: "assets/subliminado7.jpeg" },
        ]
      },
      {
        id: 6,
        title: "Grabado Láser",
        description: "",
        items: [
          { image: "assets/grabado1.jpeg" },
          { image: "assets/grabado2.jpeg" },
        ]
      }
    ],

    open(service) {
      this.activeService = service
      this.current = 0
      this.show = true
    },

    close() {
      this.show = false
    },

    next() {
      this.current = (this.current + 1) % this.activeService.items.length
    },

    prev() {
      this.current = (this.current - 1 + this.activeService.items.length) % this.activeService.items.length
    }
  }
}
