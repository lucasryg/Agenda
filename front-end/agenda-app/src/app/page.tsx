'use client'

import heroImage from "../../public/hero-barber.jpg";
import { FaWhatsapp, FaChartLine, FaCalendarAlt } from "react-icons/fa";
import { FaScissors } from "react-icons/fa6";
import { useState } from "react";
import { DialogHeader, DialogFooter, DialogTitle, DialogDescription, Dialog, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "./components/Button";
import Link from "next/link";
import Header from "./components/header";

interface Empresa {
  nome: string,
  logoURL: string,
  corPrimaria: string,
  corSecundaria: string
}

export default function Home() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [step, setStep] = useState("options");

  const resetForm = () => {
    setNome("");
    setIdade("");
    // setServico("");
    // setProfissional("");
    // setSelectedDate(new Date());
    setStep("options");
  };

  const handleDialogChange = (open: boolean) => {
    setOpenDialog(open)
    if (!open) {
      resetForm()
      setStep("options")
    }
  }

  const features = [
    {
      icon: FaCalendarAlt,
      title: "Agendamento Simples",
      description: "Reserve seu horário em poucos cliques, direto pelo app.",
    },
    {
      icon: FaScissors,
      title: "Profissionais Qualificados",
      description: "Escolha seu barbeiro preferido e garanta o melhor atendimento.",
    },
    {
      icon: FaWhatsapp,
      title: "Confirmação por Whatsapp",
      description: "Receba lembretes automáticos e confirme seu horário facilmente.",
    },
    {
      icon: FaChartLine,
      title: "Progresso",
      description: "Barbearia pode acompanhar o progresso e desempenho.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <section
        className='relative h-screen flex items-center justify-center text-center px-4 bg-cover bg-center bg-[url("/hero-barber.jpg")]'
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)), url(${heroImage})`,
        }}
      >
        <div>
        </div>
        <div className="max-w-4xl mx-auto z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-yellow-400">
            {"Agenda App "},
            <span className="block text-accent">Agenda simplificada</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            Agende seu horario! Escolha o barbeiro, dia/hora e o serviço.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={"/agendamento"}>
              <Button className="bg-yellow-300" variant="premium">Faça seu agendamento</Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Por que escolher nosso sistema?
            </h2>
            <p className="text-xl text-muted-foreground">
              Facilite o agendamento e melhore a experiência dos seus clientes
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-lg border bg-card hover:shadow-lg transition-all duration-300"
              >
                <div className="mb-4 p-3 rounded-lg bg-accent/10 w-fit">
                  <feature.icon className="text-3xl  text-yellow-400" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black text-gray-100 text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Entre em contato</h2>
          <p className="text-gray-400 mb-8">
            Tem dúvidas ou quer conhecer mais sobre nosso sistema? Fale conosco!
          </p>
          <div className="space-y-3">
            <p>Email: <a href="mailto:lucasryg@gmail.com" className="text-blue-400 hover:underline">lucasryg@gmail.com</a></p>
            <p>WhatsApp: <a href="https://wa.me/5511973736379" className="text-blue-400 hover:underline">(11) 97373-6379</a></p>
            <p>Endereço: Rua Itingucu - São Paulo, SP</p>
          </div>
        </div>
      </section>

      <Dialog open={openDialog} onOpenChange={handleDialogChange}>
        <DialogContent className="sm:max-w-lg">
          {step === "options" && (
            <>
              <DialogHeader>
                <DialogTitle>Como deseja prosseguir?</DialogTitle>
                <DialogDescription>
                  Escolha se deseja continuar com um agendamento rápido ou fazer um cadastro completo.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="flex gap-3">
                <Button onClick={() => setStep("quick")} >Somente Nome e idade</Button>
                <Button onClick={() => setStep("full")} >Fazer Cadastro Completo</Button>
              </DialogFooter>
            </>
          )}

          {step === "quick" && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle>Agendamento Rápido</DialogTitle>
                <DialogDescription>Informe seu nome, sobrenome e idade.</DialogDescription>
              </DialogHeader>
              <Input placeholder="Nome e sobrenome" required value={nome} onChange={(e) => setNome(e.target.value)} />
              <Input placeholder="Idade" required type="number" value={idade} onChange={(e) => setIdade(e.target.value)} />
              <Button className="w-full" onClick={() => setStep("agendar")}>Continuar</Button>
            </div>
          )}

          {step === "full" && (
            <div className="space-y-4">
              <DialogHeader>
                <DialogTitle>Cadastro Completo</DialogTitle>
                <DialogDescription>Preencha seus dados para uma experiência completa.</DialogDescription>
              </DialogHeader>
              <Input placeholder="Nome completo" value={nome} onChange={(e) => setNome(e.target.value)} />
              <Input placeholder="Idade" type="number" value={idade} onChange={(e) => setIdade(e.target.value)} />
              <Input placeholder="Email" />
              <Input placeholder="Telefone" />
              <Button className="w-full" onClick={() => setStep("agendar")}>Continuar</Button>
            </div>
          )}

          {step === "agendar" && (
            <div className="space-y-6">
              <DialogHeader>
                <DialogTitle>Escolha seu horário</DialogTitle>
                <DialogDescription>Selecione serviço, profissional e data desejada.</DialogDescription>
              </DialogHeader>

              <a href="agendamento">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Confirmar Agendamento</Button>
              </a>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div >
  );
}
