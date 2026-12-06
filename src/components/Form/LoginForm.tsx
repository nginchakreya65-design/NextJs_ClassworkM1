'use client'

import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import z from "zod"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { useState } from "react"
import { useRouter } from "next/navigation"

const formSchema = z.object({
  username: z.string().min(1, "Enter your username"),
  password: z.string().min(1, "Enter your password")
})

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [message, setMessage] = useState("")
  const router = useRouter()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: ''
    }
  })

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch('https://dummyjson.com/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const result: { message?: string } = await response.json()

      if (!response.ok) {
        setMessage(result.message ?? `Login failed (${response.status}).`)
        return
      }

      setMessage('Login successful!')
      setTimeout(() => router.replace('/'), 2000)
    } catch (error) {
      console.error('Login request failed:', error)
      setMessage('Could not connect to the login service. Please try again.')
    }
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your DummyJSON username and password. Try emilys / emilyspass.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {message && <p role="status" className="mb-4 text-sm">{message}</p>}
          <form id="login-submit-form" onSubmit={form.handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-4">
                <Controller
                  name="username"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <div className="grid gap-2" data-invalid={fieldState.invalid}>
                      <label htmlFor="form-rhf-demo-username">
                        Username
                      </label>
                      <Input
                        {...field}
                        id="form-rhf-demo-username"
                        type="text"
                        aria-invalid={fieldState.invalid}
                        placeholder="emilys"
                        autoComplete="username"
                      />
                      {fieldState.invalid && (
                        <p role="alert" className="text-sm font-medium text-destructive">
                          {fieldState.error?.message}
                        </p>
                      )}
                    </div>
                  )}
                />

                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <div className="grid gap-2" data-invalid={fieldState.invalid}>
                      <label htmlFor="form-rhf-demo-password">
                        Password
                      </label>
                      <Input
                        {...field}
                        type="password"
                        id="form-rhf-demo-password"
                        placeholder="Password"
                        autoComplete="current-password"
                      />
                      {fieldState.invalid && (
                        <p role="alert" className="text-sm font-medium text-destructive">
                          {fieldState.error?.message}
                        </p>
                      )}
                    </div>
                  )}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Button type="submit" form="login-submit-form">Login</Button>
                <Button variant="outline" type="button">
                  Login with Google
                </Button>
                <p className="text-center text-sm text-muted-foreground">
                  Don&apos;t have an account? <a href="#">Sign up</a>
                </p>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
