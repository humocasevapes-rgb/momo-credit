
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Layout } from '../components';

export default function Verification() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!/^\d{5}$/.test(code)) {
      setMessage('Veuillez saisir un code valide de 5 chiffres.');
      return;
    }

    setMessage(
      'Code reçu. La validation doit être activée sur le serveur.'
    );
  }

  return (
    <Layout>
      <section className="panel center">
        <h1 className="h1">Welcome to Loan Verification</h1>

        <p className="muted">
          Entrez votre numéro de téléphone et le code de
          vérification à 5 chiffres envoyé par notre équipe.
        </p>

        <form onSubmit={handleSubmit}>
          <label>Numéro de téléphone</label>
          <input
            type="tel"
            placeholder="6XX XXX XXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />

          <label>Code de vérification</label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            placeholder="Code à 5 chiffres"
            value={code}
            onChange={(e) =>
              setCode(e.target.value.replace(/\D/g, ''))
            }
            required
          />

          <button className="btn full" type="submit">
            Verify
          </button>
        </form>

        {message && <p className="notice">{message}</p>}

        <Link className="btn full" href="/approval">
          Back
        </Link>

        <p className="small muted">
          Vérification sécurisée de votre demande.
        </p>
      </section>
    </Layout>
  );
}
