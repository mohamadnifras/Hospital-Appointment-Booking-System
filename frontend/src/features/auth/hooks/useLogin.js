import { useMutation } from '@tanstack/react-query'
import { login as loginService } from '../services/auth.service'
import { useNavigate } from 'react-router-dom'

export const useLogin = () => {
    const navigate = useNavigate()

    return useMutation({
        mutationFn: loginService,
        onSuccess: (data) => {
            localStorage.setItem('token', data.token)
            navigate('/dashboard')
        },
        onError: (error) => {
            console.error('Login failed:', error)
        },
    })
}
