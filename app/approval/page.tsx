
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Layout } from '../components';

export default function Approval() {
  const [status, setStatus] = useState('pending');
  const [id, setId] = useState('');

  useEffect(() => {
    const v = sessionStorage.getItem('applicationId') || '';
    setId(v);

    if (!v) return;

    const check = async () => {
      const r = await fetch(
        `/api/applications?id=${encodeURIComponent(v)}`
      );

      if (r.ok) {
        const j = await r.json();
        setStatus(j.status);
      }
    };

    check();

    const t = setInterval(check, 5000);

    return () => clearInterval(t);
  }, []);

  return (
    <Layout>
      <section className="panel center">
        <div
          style={{
            fontSize: 62,
            color: status === 'approved' ? '#12b76a' : '#e3b400'
          }}
        >
          {status === 'approved' ? '✓' : '◷'}
        </div>

        <h1 className="h1">
          {status === 'approved'
            ? 'Demande approuvée'
            : 'Demande reçue'}
        </h1>

        <p
          className="muted"
          style={{ fontSize: 18, lineHeight: 1.6 }}
        >
          {status === 'approved'
            ? "Votre demande a été approuvée par notre équipe. Vous pouvez passer à l'étape de vérification sécurisée."
            : "Votre demande a été transmise. Elle est en attente de validation par notre équipe. Cette page se met à jour automatiquement."}
        </p>

        {id && (
          <p className="small muted">
            Référence : {id}
          </p>
        )}

        {status === 'approved' ? (
          <Link className="btn full" href="/verification">
            Continuer →
          </Link>
        ) : (
          <div className="notice">
            Vous pouvez garder cette page ouverte. Notre équipe doit approuver le dossier avant de poursuivre.
          </div>
        )}

        <p className="small muted" style={{ marginTop: 24 }}>
          Besoin d'aide ? Contactez notre service client via les coordonnées officielles indiquées sur votre contrat.
        </p>
      </section>
    </Layout>
  );
}
