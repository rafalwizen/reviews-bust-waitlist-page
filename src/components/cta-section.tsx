import { WaitlistForm } from "./waitlist-form"

export function CtaSection() {
    return (
        <section className="px-4 py-16 md:py-24 bg-primary text-primary-foreground">
            <div className="container mx-auto max-w-4xl text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                <h2 className="text-3xl md:text-4xl font-bold text-balance">Bądź pierwszym, który skorzysta z Opinie+</h2>
                <p className="text-lg text-primary-foreground/90 text-balance max-w-2xl mx-auto leading-relaxed">
                    Dołącz do listy oczekujących i otrzymaj wczesny dostęp oraz specjalną zniżkę na start
                </p>

                <WaitlistForm variant="secondary" showIcon={false} />
            </div>
        </section>
    )
}
