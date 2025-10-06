import { Button } from "@/components/ui/button"
import { Waves, Flame, Coffee, Wifi, Car, Wind, Utensils, Shield } from "lucide-react"

const servicios = [
  {
    icon: Waves,
    title: "Piscina",
    description: "Piscina climatizada disponible todo el año para disfrutar en cualquier temporada.",
  },
  {
    icon: Flame,
    title: "Parrilla Privada",
    description: "Cada cabaña cuenta con su propia parrilla y espacio para comer al aire libre.",
  },
  {
    icon: Coffee,
    title: "Desayuno Opcional",
    description: "Desayuno continental disponible bajo pedido. Consultá al momento de reservar.",
  },
  {
    icon: Wifi,
    title: "WiFi de Alta Velocidad",
    description: "Conexión a internet de alta velocidad en todas las cabañas sin cargo adicional.",
  },
  {
    icon: Car,
    title: "Estacionamiento Privado",
    description: "Espacio de estacionamiento cubierto y seguro para cada cabaña.",
  },
  {
    icon: Wind,
    title: "Aire Acondicionado",
    description: "Climatización frío/calor en todos los ambientes para tu máximo confort.",
  },
  {
    icon: Utensils,
    title: "Cocina Equipada",
    description: "Cocina completa con heladera, microondas, vajilla y todos los utensilios necesarios.",
  },
  {
    icon: Shield,
    title: "Seguridad 24/7",
    description: "Complejo cerrado con vigilancia las 24 horas para tu tranquilidad.",
  },
]

export default function ServiciosPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-balance">Servicios e Instalaciones</h1>
          <p className="text-lg text-muted-foreground text-pretty">
            Todo lo que necesitás para una estadía perfecta en las sierras
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicios.map((servicio, index) => (
              <div
                key={index}
                className="flex flex-col items-start p-6 rounded-lg border border-border hover:border-foreground/20 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-muted mb-4">
                  <servicio.icon className="h-7 w-7 text-foreground" />
                </div>
                <h3 className="font-semibold text-xl mb-3">{servicio.title}</h3>
                <p className="text-muted-foreground text-pretty">{servicio.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center text-balance">
            Información Adicional
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Check-in / Check-out</h3>
              <p className="text-muted-foreground mb-2">Check-in: a partir de las 15:00 hs</p>
              <p className="text-muted-foreground">Check-out: hasta las 10:00 hs</p>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Mascotas</h3>
              <p className="text-muted-foreground">
                Aceptamos mascotas pequeñas bajo consulta previa. Consultá condiciones al momento de reservar.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Limpieza</h3>
              <p className="text-muted-foreground">
                Servicio de limpieza incluido. Cambio de ropa blanca cada 3 días en estadías prolongadas.
              </p>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Actividades Cercanas</h3>
              <p className="text-muted-foreground">
                Senderismo, cabalgatas, pesca deportiva y visitas a pueblos serranos cercanos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">¿Tenés alguna consulta?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Estamos para ayudarte a planificar tu estadía perfecta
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
