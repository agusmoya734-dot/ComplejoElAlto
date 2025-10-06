import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Mountain, Wifi, Car, Coffee } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/20 z-10" />
        <Image
          src="/mountain-cabin-complex-with-beautiful-sierra-lands.jpg"
          alt="Complejo El Alto"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto animate-fade-in-up">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-6 text-balance">
            Descansá en la tranquilidad de las sierras
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty animate-fade-in-delay">
            Cabañas totalmente equipadas en un entorno natural único
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay">
            <Button
              asChild
              size="lg"
              className="bg-white text-black hover:bg-white/90 text-lg px-8 transition-all duration-300 hover:scale-105"
            >
              <Link href="/cabanas">
                Ver Cabañas
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent text-white border-white hover:bg-white/10 text-lg px-8 transition-all duration-300 hover:scale-105"
            >
              <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
                Reservar Ahora
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-background">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4 text-balance">Tu refugio en las sierras</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Disfrutá de la naturaleza sin renunciar a la comodidad
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Mountain,
                title: "Entorno Natural",
                description: "Rodeado de montañas y naturaleza",
              },
              {
                icon: Wifi,
                title: "WiFi Incluido",
                description: "Conexión de alta velocidad",
              },
              {
                icon: Car,
                title: "Estacionamiento",
                description: "Espacio privado para tu vehículo",
              },
              {
                icon: Coffee,
                title: "Totalmente Equipado",
                description: "Todo lo necesario para tu estadía",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4 transition-all duration-300 hover:bg-muted/80">
                  <feature.icon className="h-8 w-8 text-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">
            ¿Listo para tu próxima escapada?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Contactanos para consultar disponibilidad y tarifas
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 hover:scale-105"
          >
            <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
              Reservar por WhatsApp
            </a>
          </Button>
        </div>
      </section>
    </main>
  )
}
