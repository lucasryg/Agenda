'use client'

import { useEffect, useState } from "react"
import { Calendar } from "@/components/ui/calendar"
import { ptBR } from "date-fns/locale"
import { addHours, setHours, setMinutes, format, isEqual } from "date-fns"
import Header from "../components/header"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Crown, Scissors, Sparkles } from "lucide-react"
import Link from "next/link"
import { Button } from "../components/Button"
import { useSearchParams } from "next/navigation"
import { ProfessionalCard } from "../components/ProfessionalCard"
import { getServicos } from "@/lib/api/servicos"
import { getProfissionais } from "@/lib/api/profissionais"
import { toast } from "@/components/ui/sonner"

interface Servico {
    servicoId: number 
    nome: string 
    descricao: number
    Icon: string
    duracaoMinutos: number
    valor: number
    empresaId: number
}

interface Profissional {
    id: number
    nome: string
    especialidades: string[]
}

export default function AgendamentoPage() {

    const [selectedServico, setSelectedServico] = useState<Servico[]>();
    const [selectedProfissional, setSelectedProfissional] = useState<typeof professionals[0] | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date>();
    const [selectedTime, setSelectedTime] = useState<Date | null>(null);
    const [horariosOcupados, setHorariosOcupados] = useState<Date[]>([]);
    const [selectedProfessional, setSelectedProfessional] = useState<typeof professionals[0] | null>(null);
    const [authChoiceOpen, setAuthChoiceOpen] = useState(false);
    const [step, setStep] = useState(1);
    const [servicos, setServicos] = useState<Servico[]>([]);
    const [profissionais, setProfissionais] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function carregar() {
            try {
                const [s, p] = await Promise.all([getServicos(), getProfissionais()]);
                setServicos(s);
                setProfissionais(p);
            } catch (e) {
                toast.error("Erro ao carregar dados");
            } finally {
                setLoading(false);
            }
        }
        carregar();
    }, []);

    useEffect(() => {
        if (!selectedDate) return
        // exemplo: horários já ocupados das 10h e 14h
        const base = setHours(selectedDate, 10)
        const ocupado1 = setMinutes(base, 0)
        const ocupado2 = setHours(selectedDate, 14)
        setHorariosOcupados([ocupado1, ocupado2])
    }, [selectedDate])

    // ⏰ Gerar horários de 08h às 20h
    const gerarHorarios = () => {
        if (!selectedDate) return []
        const inicio = setHours(selectedDate, 8)
        const fim = setHours(selectedDate, 20)
        const horarios: Date[] = []
        let horaAtual = inicio

        while (horaAtual <= fim) {
            horarios.push(horaAtual)
            horaAtual = addHours(horaAtual, 1)
        }
        return horarios
    }

    const horarios = gerarHorarios()

    // 🟩 Verifica se o horário está ocupado
    const isOcupado = (hora: Date) =>
        horariosOcupados.some((h) => isEqual(h, hora));

    const services = [
        {
            id: "Nenhum serviço encontrado",
            name: "f",
            description: "Traditional haircuts and styling",
            price: "$45",
            icon: Scissors,
        }
    ];

    const professionals = [
        {
            id: 1,
            name: "Marcus Johnson",
            image: "../../public/pp.jpg'",
            specialty: "Classic Cuts & Beard Styling",
            rating: 5,
            price: "$45",
            service: "classic",
        },
        {
            id: 2,
            name: "Alex Rivera",
            image: "../../public/pp.jpg'",
            specialty: "Modern Fades & Hair Design",
            rating: 5,
            price: "$50",
            service: "modern",
        },
        {
            id: 3,
            name: "David Chen",
            image: "../../public/pp.jpg'",
            specialty: "Premium Grooming Experience",
            rating: 5,
            price: "$55",
            service: "premium",
        },
    ];

    // 🟦 Avançar / Voltar etapas
    const nextStep = () => setStep((s) => s + 1)
    const prevStep = () => setStep((s) => s - 1)

    const handleNext = () => setStep((prev) => prev + 1)
    const handleBack = () => setStep((prev) => prev - 1)


    const salvarServico = (servicos: Servico[]) => {
        setSelectedServico(servicos);
        nextStep();
    };



    const salvarProfissional = (professional: typeof professionals[0]) => {
        setSelectedProfissional(professional);
        nextStep();
    };

    const salvarAgendamento = () => {
        if (!selectedServico || !selectedProfissional || !selectedDate || !selectedTime) {
            alert("Por favor, complete todas as etapas do agendamento.");
            return;
        }

        nextStep();
    };

    return (
        <div className="relative w-full min-h-screen overflow-hidden">
            <Header />
            {/* Etapa 1 - Serviços */}
            {step === 1 && (
                <section className=" flex flex-col justify-center items-center text-center p-6 transition-all">
                    <Link href={"/"}>
                        <Button
                            variant="ghost"
                            className="mb-8"
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar para a página inicial
                        </Button>
                    </Link>
                    <div className="container mx-auto px-4 py-8 pt-24">

                        <div className="mb-12 text-center">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                                Selecione o seu Serviço
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Escolha o serviço que melhor atende às suas necessidades.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {servicos.map((service) => {
                                const Icon = service.Icon;
                                return (
                                    <Card key={service.servicoId} className="hover:shadow-lg transition-shadow">
                                        <CardHeader>
                                            <div className="flex justify-center mb-4">
                                                <div className="p-4 bg-primary/10 rounded-full">
                                                    {/* <Icon className="h-8 w-8 text-primary" /> */}
                                                </div>
                                            </div>
                                            <CardTitle className="text-center">{service.nome}</CardTitle>
                                            <CardDescription className="text-center">
                                                {!service.descricao}
                                            </CardDescription>
                                        </CardHeader>
                                        <CardContent>
                                            <p className="text-3xl font-bold text-center text-primary">
                                                R${service.valor}
                                            </p>
                                        </CardContent>
                                        <CardFooter>
                                            <Button
                                                variant="premium"
                                                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black"

                                            // onClick={() => salvarServico(service.filter(s => s.id === service.ServicoId))}
                                            >
                                                Selecionar
                                            </Button>
                                        </CardFooter>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* Etapa 2 - Profissionais */}
            {step === 2 && (
                <section className=" flex flex-col justify-center items-center text-center p-6 transition-all">
                    <div className="container mx-auto px-4 py-8 pt-24">

                        <Button
                            variant="ghost"
                            className="mb-8"
                            onClick={() => prevStep()}
                        >
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Voltar para seleção de serviço
                        </Button>


                        <div className="mb-12 text-center">
                            <h1 className="text-4xl md:text-5xl font-bold mb-4">
                                Selecione o Profissional
                            </h1>
                            <p className="text-xl text-muted-foreground">
                                Escolha o profissional que você prefere para o seu serviço.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {/* {filteredProfessionals.map((professional) => (
                                <ProfessionalCard
                                    key={professional.id}
                                    {...professional}
                                    onBook={() => salvarProfissional(professional)}
                                />
                            ))} */}
                        </div>
                    </div>
                </section>
            )}

            {/* Etapa 3 - Data e horário */}
            {/* STEP 3 */}
            {step === 3 && (
                <section className="flex flex-col items-center justify-center w-full min-h-screen bg-gray-50 py-12">
                    <h1 className="text-3xl font-bold mb-2 text-center">Escolha a data e o horário</h1>
                    <p className="text-gray-500 mb-8 text-center">Selecione o dia e o horário disponíveis para o seu agendamento.</p>

                    <div className="grid md:grid-cols-2 gap-10 bg-white rounded-2xl shadow-lg p-8 max-w-5xl w-full">

                        {/* 📅 Calendário */}
                        <div className="flex flex-col items-center">
                            <h2 className="text-lg font-semibold mb-4">Selecione uma data</h2>

                            <Calendar
                                mode="single"
                                selected={selectedDate || undefined}
                                onSelect={setSelectedDate}
                                locale={ptBR}
                                // ⛔ Desabilita dias anteriores a hoje
                                disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                                className="rounded-lg border shadow-sm"
                            />
                        </div>

                        {/* ⏰ Horários disponíveis */}
                        <div className="flex flex-col items-center">
                            <h2 className="text-lg font-semibold mb-4">Selecione o horário</h2>

                            {!selectedDate ? (
                                <p className="text-gray-400 text-center mt-12">
                                    Selecione uma data para ver os horários disponíveis.
                                </p>
                            ) : (
                                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 w-full">
                                    {horarios.map((hora, index) => {
                                        const ocupado = isOcupado(hora);
                                        const isSelected = isEqual(selectedTime || new Date(0), hora);
                                        const horaFormatada = format(hora, "HH:mm");

                                        return (
                                            <button
                                                key={index}
                                                disabled={ocupado}
                                                onClick={() => !ocupado && setSelectedTime(hora)}
                                                className={`p-2 rounded-lg text-sm font-medium border transition-all duration-150 
                    ${ocupado
                                                        ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                                        : isSelected
                                                            ? "bg-yellow-400 text-white border-white"
                                                            : "bg-green-500 hover:bg-green-600 text-white shadow-sm"}
                  `}
                                            >
                                                {horaFormatada}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Botões de navegação */}
                    <div className="mt-8 flex gap-4">
                        <Button onClick={prevStep} variant="outline">
                            Voltar
                        </Button>
                        <Button
                            onClick={salvarAgendamento}
                            className="bg-yellow-300 hover:bg-amber-50 text-black"
                            disabled={!selectedDate || !selectedTime}
                        >
                            Confimar agendamento
                        </Button>
                    </div>
                </section>
            )}

            {step === 4 && (
                <section>
                    <div className="flex flex-col items-center justify-center w-full h-screen text-center p-6">
                        <h1 className="text-4xl font-bold mb-4">Agendamento Confirmado! ✅</h1>


                        {selectedServico?.map(s => (
                            <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md text-left space-y-3">
                                <p key={s.servicoId} className="text-lg mb-2">
                                    Você agendou o serviço de <strong>{s.nome}</strong>
                                </p>
                                <p><strong>Profissinal:</strong> { }</p>
                                <p><strong>Data:</strong> {}</p>
                                <p><strong>Horario:</strong> { }</p>
                            </div>
                        ))}
                        <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-md text-left space-y-3">
                            {/* <p><strong>Serviço:</strong> {selectedServico?}</p>
                            <p><strong>Profissional:</strong> {selectedProfissional?.name}</p>
                            <p><strong>Data:</strong> {selectedDate ? format(selectedDate, "dd/MM/yyyy") : ""}</p>
                            <p><strong>Horário:</strong> {selectedTime ? format(selectedTime, "HH:mm") : ""}</p> */}
                        </div>

                        <p className="text-lg mt-6 mb-8">
                            Obrigado por agendar com a gente. Estamos ansiosos para atendê-lo!
                        </p>

                        <Link href={"/"}>
                            <Button variant="premium" className="bg-yellow-400 hover:bg-yellow-500 text-black">
                                Voltar para a página inicial
                            </Button>
                        </Link>
                    </div>
                </section>
            )
            }

        </div >
    )
}

