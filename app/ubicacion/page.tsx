import { MapPin, Navigation, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function UbicacionPage() {
  return (
    <main className="min-h-screen pt-16">
      {/* Header */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6 text-balance">Ubicación</h1>
          <p className="text-lg text-muted-foreground text-pretty">Encontranos en el corazón de las sierras</p>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-lg overflow-hidden border border-border mb-12">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d425.86699117036204!2d-64.58776273485773!3d-31.360747217137103!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x942d6e5ac6b2cf6d%3A0xeef8ae160180f2f8!2sComplejo%20EL%20ALTO!5e0!3m2!1ses-419!2sar!4v1759785818675!5m2!1ses-419!2sar"   
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Complejo El Alto"
            />
          </div>
          

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-border">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-muted mb-4">
                <MapPin className="h-7 w-7 text-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Dirección</h3>
              <p className="text-muted-foreground text-sm">
                Camino a las Sierras Km 12
                <br />
                Villa General Belgrano
                <br />
                Córdoba, Argentina
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-border">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-muted mb-4">
                <Navigation className="h-7 w-7 text-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Distancias</h3>
              <p className="text-muted-foreground text-sm">
                Villa General Belgrano: 5 km
                <br />
                Córdoba Capital: 85 km
                <br />
                Aeropuerto: 95 km
              </p>
            </div>

            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-border">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-muted mb-4">
                <Clock className="h-7 w-7 text-foreground" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Horarios</h3>
              <p className="text-muted-foreground text-sm">
                Check-in: 15:00 hs
                <br />
                Check-out: 10:00 hs
                <br />
                Recepción: 9:00 - 20:00 hs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Directions Section */}
      <section className="py-20 px-4 bg-muted">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8 text-center text-balance">Cómo Llegar</h2>

          <div className="space-y-6 mb-12">
            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Desde Córdoba Capital</h3>
              <p className="text-muted-foreground text-pretty">
                Tomá la Ruta Provincial E-55 hacia el sur. Continuá por aproximadamente 80 km hasta Villa General
                Belgrano. Desde el centro del pueblo, seguí las indicaciones hacia "Camino a las Sierras" por 5 km más.
                El complejo está señalizado sobre mano derecha.
              </p>
            </div>

            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Desde Buenos Aires</h3>
              <p className="text-muted-foreground text-pretty">
                Por Ruta Nacional 9 hasta Córdoba Capital (aproximadamente 700 km). Luego seguí las indicaciones
                anteriores hacia Villa General Belgrano.
              </p>
            </div>

            <div className="bg-background p-6 rounded-lg">
              <h3 className="font-semibold text-xl mb-3">Lugares de Interés Cercanos</h3>
              <ul className="text-muted-foreground space-y-2">
                <li>• Villa General Belgrano (centro): 5 km</li>
                <li>• Cervecería artesanal: 3 km</li>
                <li>• Senderos de trekking: 2 km</li>
                <li>• Río Los Reartes: 7 km</li>
                <li>• La Cumbrecita: 25 km</li>
              </ul>
            </div>
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=-31.4,-64.5"
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir en Google Maps
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-balance">¿Necesitás ayuda para llegar?</h2>
          <p className="text-lg text-muted-foreground mb-8 text-pretty">
            Contactanos y te ayudamos con las indicaciones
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
