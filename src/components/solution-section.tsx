import { Card, CardContent } from "@/components/ui/card"

export function SolutionSection() {
    return (
        <section className="px-4 py-16 md:py-24">
            <div className="container mx-auto max-w-5xl">
                <div className="text-center space-y-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
                    <h2 className="text-3xl md:text-4xl font-bold text-balance">Jak Opinie+ Ci pomoże?</h2>
                    <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
                        Automatyzujemy proces zbierania opinii, abyś mógł skupić się na prowadzeniu biznesu
                    </p>
                </div>

                <div className="space-y-6 max-w-3xl mx-auto">
                    <Card className="border-2 transition-all duration-300 hover:shadow-md animate-in fade-in slide-in-from-left-4 duration-1000 delay-100">
                        <CardContent className="p-6 md:p-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                    1
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-semibold">Automatyczne prośby o opinie</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Wysyłaj spersonalizowane prośby o opinie w odpowiednim momencie po zakupie lub usłudze
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-2 transition-all duration-300 hover:shadow-md animate-in fade-in slide-in-from-left-4 duration-1000 delay-200">
                        <CardContent className="p-6 md:p-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                    2
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-semibold">Śledzenie opinii</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Monitoruj wszystkie opinie w jednym miejscu i reaguj na nie szybko
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-2 transition-all duration-300 hover:shadow-md animate-in fade-in slide-in-from-left-4 duration-1000 delay-300">
                        <CardContent className="p-6 md:p-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                                    3
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-xl font-semibold">Analiza feedbacku</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Otrzymuj wgląd w to, co klienci myślą o Twojej firmie i gdzie możesz się poprawić
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
