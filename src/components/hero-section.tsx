import { Badge } from "@/components/ui/badge"
import { WaitlistForm } from "./waitlist-form"

export function HeroSection() {
    return (
        <section className="px-4 py-16 md:py-24 lg:py-32">
            <div className="container mx-auto max-w-5xl">
                <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                        🚧 Aplikacja w fazie rozwoju
                    </Badge>

                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-balance max-w-3xl">
                        Opinie<span className="text-primary">+</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl leading-relaxed">
                        Pomożemy Twojej firmie zdobyć więcej opinii Google
                    </p>

                    <div className="w-full mt-8">
                        <WaitlistForm />
                    </div>
                </div>
            </div>
        </section>
    )
}
