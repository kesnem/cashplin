// eslint-disable-next-line @typescript-eslint/no-unused-vars
import React, { InputHTMLAttributes, useState, useCallback } from 'react';
import { currency } from './masks';
import { Date } from './masks';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  mask?: 'cpf' | 'currency' | 'Date';
}

const Input: React.FC<InputProps> = ({ mask, ...props }) => {
  // A função a baixo limita o número de dígitos que o usuário pode ter no input, elimina caracteres que não sejam números e adiciona uma máscara a esses números.
  const handleOnKeyUp = useCallback(
    (e: React.FormEvent<HTMLInputElement>) => {
      if (mask === 'currency') {
        currency(e);
      }
      if (mask === 'Date') {
        Date(e);
      }
    },
    [mask],
  );

  return <input {...props} onChange={handleOnKeyUp} />;
};

export default Input;
