"use client";
import { useState } from 'react';
import { useLogin } from '@/features/auth/hooks';
import {
    Box,
    Button,
    TextField,
    Paper,
    CircularProgress,
    Alert,
} from '@mui/material';
import Logo from '@/components/logo/logo';

export default function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { handleLogin, loading, error } = useLogin();

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        await handleLogin({ email, password });
    };

    return (
        <Box
            minHeight="100vh"
            display="flex"
            alignItems="center"
            justifyContent="center"
            sx={{ background: 'linear-gradient(135deg, #1e293b 0%, #64748b 100%)' }}
        >
            <Paper elevation={6} sx={{ p: 4, borderRadius: 3, minWidth: 350 }}>
                <Box display="flex" justifyContent="center" mb={2}>
                    <Logo width={150} height={150} />
                </Box>
                <form onSubmit={onSubmit}>
                    <TextField
                        label="E-mail"
                        type="email"
                        fullWidth
                        margin="normal"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <TextField
                        label="Senha"
                        type="password"
                        fullWidth
                        margin="normal"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    <Box sx={{ mt: 2, minHeight: 48, display: 'flex', alignItems: 'center' }}>
                        {error ? (
                            <Alert severity="error" sx={{ width: '100%', p: 0.5 }}>
                                {error}
                            </Alert>
                        ) : null}
                    </Box>
                    <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        fullWidth
                        sx={{ mt: 3, position: 'relative' }}
                        disabled={loading}
                        startIcon={
                            loading ? (
                                <CircularProgress size={20} />
                            ) : (
                                <span style={{ width: 20, display: 'inline-block', visibility: 'hidden' }} />
                            )
                        }
                    >
                        {loading ? 'Acessando..' : 'Acessar'}
                    </Button>
                </form>
            </Paper>
        </Box>
    );
}