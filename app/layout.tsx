import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Momo Crédit Cameroun', description: 'Demande de crédit mobile au Cameroun' };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="fr"><body>{children}</body></html>; }
