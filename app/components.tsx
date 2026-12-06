import Link from 'next/link';
export function Header({back}:{back?:string}) { return <header className="top">{back&&<Link className="back" href={back}>←</Link>}<div className="brand"><span className="brandmark">MC</span> Crédit</div></header>; }
export function Footer(){return <footer className="footer">© 2026 Momo Crédit Cameroun<br/>Service indépendant de financement mobile · Conditions applicables</footer>}
export function Layout({children,back}:{children:React.ReactNode;back?:string}){return <main className="shell"><Header back={back}/>{children}<Footer/></main>}
