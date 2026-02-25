import { useState } from "react"
import { z, ZodError } from "zod"
import { AxiosError } from "axios"
import { useNavigate } from "react-router"

import { api } from "../services/api"

import { Input } from "../components/input"
import { Button } from "../components/Button"

const signUpSchema = z.object({
    name: z.string().trim().min(1, {message: "Informe o nome"}),
    email: z.string().email({message: "E-mail inválido"}),
    password: z.string().min(6, {message: "Senha deve ter pelo menos 6 digítos"}),
    passwordConfirm: z.string({message: "Comfirme a senha"})
}).refine((data) => data.password === data.passwordConfirm, {
    message: "As senhas não são iguais",
    path: ["passwordConfirm"]
})

export function SignUp() {
    const [nome, setName ] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [passwordConfirm, setPasswordConfirm] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

   async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        

    try {
        setIsLoading(true)

        const data = signUpSchema.parse({
            nome,
            email,
            password,
            passwordConfirm
        })

        await api.post("/users", data)

        if(confirm("Cadastrado com sucesso")){
            navigate("/")
        }

    } catch (error) {
        if(error instanceof ZodError) {
            return alert(error.issues[0].message)
        }

        if(error instanceof AxiosError){
            return alert(error.response?.data.message)
        }

        alert("Não foi possivekl cadastrar")
    } finally{
        setIsLoading(false)
    }
}


    return (
    <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
        <Input required 
        legend="Nome"
        placeholder="seu nome"
        onChange={(e) => setName(e.target.value)}
        />


        <Input required 
        legend="E-mail"
        type="email" 
        placeholder="seu@email.com"
        onChange={(e) => setEmail(e.target.value)}
        />
        

        <Input required 
        legend="Senha"
        type="password" 
        placeholder="12345"
        onChange={(e) => setPassword(e.target.value)}
        />

        <Input required 
        legend="Confirme a enha"
        type="password" 
        placeholder="12345"
        onChange={(e) => setPasswordConfirm(e.target.value)}
        />


        <Button type="submit" isLoading={isLoading}>Criar</Button>


        <a href="/" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Já tenho uma conta</a>
    </form>
    )
}