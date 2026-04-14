'use client'

import { Calendar, User } from "lucide-react";
import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import { LoginSignupDialog } from "./LoginSignUpDialog";
import { Button } from "./Button";
import Link from "next/link";



export default function Header() {

    const [showLoginDialog, setShowLoginDialog] = useState(false);

    const handleLoginSuccess = (userEmail: string) => {
        setShowLoginDialog(false);
    };
    //Requisiçaõ para pegar o nome do cliente ou empresa


    return (
        <>
            <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">

                    <Link className="flex flex-row items-center gap-3" href={"/"}>
                        <FaCalendarAlt className="text-4xl text-yellow-400" />
                        <p>Agenda App</p>
                    </Link>

                    <div className="flex items-center gap-3">
                        <Link href={"/agendamento"}>
                            <Button
                                variant="premium"
                                size="icon"
                                aria-label="Book appointment"
                            >
                                <Calendar className="h-5 w-5" />
                            </Button>
                        </Link>


                        <Button
                            variant="outline"
                            className="bg-yellow-300"
                            onClick={() => setShowLoginDialog(true)}
                        >
                            <User className="h-4 w-4" />
                            Login
                        </Button>
                    </div>
                </div>
            </header>

            <LoginSignupDialog
                open={showLoginDialog}
                onOpenChange={setShowLoginDialog}
                onSuccess={handleLoginSuccess}
            />
        </>
    )
}