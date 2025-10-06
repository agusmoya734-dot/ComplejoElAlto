import { Button } from "@/components/ui/button"
export default function GaleriaPage() {
  const images = [
    {
      src: "/mountain-cabin-exterior-with-sierra-landscape.jpg",
      alt: "Vista exterior del complejo",
    },
    {
      src: "/cozy-cabin-living-room.png",
      alt: "Living comedor",
    },
    {
      src: "/modern-cabin-bedroom-with-mountain-views.jpg",
      alt: "Dormitorio principal",
    },
    {
      src: "/outdoor-pool-with-mountain-backdrop.jpg",
      alt: "Piscina",
    },
    {
      src: "/cabin-kitchen-fully-equipped-modern.jpg",
      alt: "Cocina equipada",
    },
    {
      src: "/outdoor-barbecue-area-with-mountain-views.jpg",
      alt: "Área de parrilla",
    },
    {
      src: "/sunset-over-sierra-mountains-landscape.jpg",
      alt: "Atardecer en las sierras",
    },
    {
      src: "/cabin-bathroom-modern-design.jpg",
      alt: "Baño",
    },
    {
      src: "/mountain-hiking-trail-nature.jpg",
      alt: "Senderos cercanos",
    },
  ]

  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-balance">Galería de Fotos</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Descubrí la belleza de nuestro complejo y sus alrededores
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative aspect-[4/3] overflow-hidden rounded-lg group cursor-pointer">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">¿Te gustó lo que viste?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">Reservá ahora y viví la experiencia completa</p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
              Reservar por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </main>
  )
}
