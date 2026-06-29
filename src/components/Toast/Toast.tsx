import React, { useEffect } from 'react';
import './Toast.css';

interface ToastProps {
    mensagem: string;
    tipo: 'sucesso' | 'erro';
    onClose: () => void;
    duracao?: number;
}

export function Toast({ mensagem, tipo, onClose, duracao = 5000 }: ToastProps) {

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, duracao);
        return () => clearTimeout(timer);
    }, [duracao, onClose]);

    return (
        <div className={`toast-container toast-${tipo}`}>
            <span className="toast-message">{mensagem}</span>
            <button className="toast-close" onClick={onClose}>&times;</button>
        </div>
    );
}