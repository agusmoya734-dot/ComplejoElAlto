import { Heart, Users, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NosotrosPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-balance">Sobre Nosotros</h1>
          <p className="text-lg text-muted-foreground text-pretty">Nuestra historia y compromiso con tu descanso</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">Nuestra Historia</h2>
              <div className="space-y-4 text-muted-foreground text-pretty">
                <p>
                  Complejo El Alto nació del sueño de crear un refugio en las sierras donde las familias pudieran
                  reconectarse con la naturaleza sin renunciar a la comodidad.
                </p>
                <p>
                  Desde hace más de 15 años, recibimos a visitantes de todo el país que buscan descanso, tranquilidad y
                  la calidez de un lugar pensado para disfrutar.
                </p>
                <p>
                  Cada cabaña fue diseñada con atención al detalle, combinando el estilo serrano tradicional con las
                  comodidades modernas que nuestros huéspedes merecen.
                </p>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden">
              <img
                src="/beautiful-mountain-landscape-with-cabin-complex-at.jpg"
                alt="Complejo El Alto"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12 text-center text-balance">Nuestros Valores</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background mb-6">
                <Heart className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Hospitalidad</h3>
              <p className="text-muted-foreground text-pretty">
                Cada huésped es parte de nuestra familia. Nos dedicamos a hacer que tu estadía sea inolvidable con
                atención personalizada y calidez humana.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background mb-6">
                <Leaf className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Naturaleza</h3>
              <p className="text-muted-foreground text-pretty">
                Respetamos y cuidamos el entorno natural que nos rodea. Promovemos prácticas sustentables y el disfrute
                responsable de las sierras.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-background mb-6">
                <Users className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="font-semibold text-xl mb-3">Descanso</h3>
              <p className="text-muted-foreground text-pretty">
                Creemos que el verdadero descanso viene de la paz y la tranquilidad. Nuestro complejo está diseñado para
                que te desconectes y recargues energías.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">Nuestro Compromiso</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Trabajamos cada día para ofrecerte la mejor experiencia en las sierras. Desde el mantenimiento impecable de
            nuestras instalaciones hasta la atención personalizada, cada detalle cuenta.
          </p>
          <p className="text-lg text-muted-foreground mb-12 text-pretty">
            Tu satisfacción es nuestra prioridad, y nos esforzamos por superar tus expectativas en cada visita.
          </p>
          <div className="relative h-96 rounded-lg overflow-hidden">
            <img
              src="/happy-family-enjoying-mountain-cabin-vacation.jpg"
              alt="Huéspedes disfrutando"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">Vení a conocernos</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Estamos esperándote para brindarte la mejor experiencia en las sierras
          </p>
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            <a href="https://wa.me/5493572501030" target="_blank" rel="noopener noreferrer">
              Reservar Ahora
            </a>
          </Button>
        </div>
      </section>
    </main>
  )
}
