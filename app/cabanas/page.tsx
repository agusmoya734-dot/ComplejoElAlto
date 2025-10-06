import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Bed, Bath, Maximize } from "lucide-react"

const cabanas = [
  {
    name: "Cabaña Estándar",
    capacity: "2-4 personas",
    beds: "1 dormitorio",
    bathrooms: "1 baño",
    size: "45m²",
    description:
      "Perfecta para parejas o familias pequeñas. Incluye cocina equipada, living comedor, parrilla privada y vista a las sierras.",
    amenities: ["Aire acondicionado", "WiFi", "TV", "Parrilla", "Estacionamiento"],
    image: "/cozy-mountain-cabin-interior-with-modern-amenities.jpg",
  },
  {
    name: "Cabaña Superior",
    capacity: "4-6 personas",
    beds: "2 dormitorios",
    bathrooms: "2 baños",
    size: "70m²",
    description:
      "Ideal para familias. Amplia, luminosa y totalmente equipada. Cuenta con galería cubierta y acceso directo a la piscina.",
    amenities: ["Aire acondicionado", "WiFi", "TV", "Parrilla", "Estacionamiento", "Jacuzzi"],
    image: "/spacious-luxury-cabin-with-mountain-views-and-mode.jpg",
  },
  {
    name: "Cabaña Premium",
    capacity: "6-8 personas",
    beds: "3 dormitorios",
    bathrooms: "2 baños",
    size: "95m²",
    description:
      "Nuestra cabaña más espaciosa. Diseño premium con todas las comodidades. Ideal para grupos grandes o familias numerosas.",
    amenities: ["Aire acondicionado", "WiFi", "TV", "Parrilla", "Estacionamiento", "Jacuzzi", "Chimenea"],
    image: "/premium-mountain-cabin-with-fireplace-and-luxury-a.jpg",
  },
]

export default function CabanasPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 z-0">
          <img 
            src="/mountain-cabin-complex-with-beautiful-sierra-lands.jpg" 
            alt="Background" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-balance">Nuestras Cabañas</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Elegí la cabaña perfecta para tu estadía. Todas totalmente equipadas y con vista a las sierras.
          </p>
        </div>
      </section>

      {/* Cabañas List */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {cabanas.map((cabana, index) => (
            <Card key={index} className="overflow-hidden">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <img
                    src={cabana.image || "/placeholder.svg"}
                    alt={cabana.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8 flex flex-col justify-between">
                  <div>
                    <h2 className="font-serif text-3xl font-bold mb-4">{cabana.name}</h2>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="h-4 w-4" />
                        {cabana.capacity}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Bed className="h-4 w-4" />
                        {cabana.beds}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Bath className="h-4 w-4" />
                        {cabana.bathrooms}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Maximize className="h-4 w-4" />
                        {cabana.size}
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 text-pretty">{cabana.description}</p>

                    <div className="mb-6">
                      <h3 className="font-semibold mb-3">Servicios incluidos:</h3>
                      <div className="flex flex-wrap gap-2">
                        {cabana.amenities.map((amenity, i) => (
                          <span key={i} className="px-3 py-1 bg-muted text-sm rounded-full">
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Button asChild size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
                      Reservar esta cabaña
                    </a>
                  </Button>
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">¿Necesitás más información?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Contactanos para consultar disponibilidad, tarifas y promociones especiales
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
              Consultar por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </main>
  )
}
