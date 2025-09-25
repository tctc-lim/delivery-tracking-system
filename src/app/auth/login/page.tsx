'use client'

import React from 'react'
import { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'react-hot-toast'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Please fill in all fields')
      return
    }
    toast.success('Logged in successfully!')
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="p-8 rounded-lg shadow-md w-full max-w-md">
        <div className="flex justify-center items-center">
          <Image src="/login-icon.png" alt="logo" width={270} height={100} className='mb-3' />
        </div>
        <h1 className="text-2xl font-bold mb-3 text-center text-cyan-400">Welcome Back!</h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label className='text-white mb-2 text-md' htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              className='text-white'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <Label className='text-white mb-2 text-md' htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              className='text-white'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 cursor-pointer transition-all duration-300">Log In</Button>
        </form>
      </div>
    </div>
  )
}

export default LoginPage