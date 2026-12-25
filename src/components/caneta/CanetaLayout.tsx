import type { ReactNode } from 'react';
import { noto } from '@/components/noto/NotoLayout';

// O Caneta em Dia usa o mesmo verde (#8FD64B), o mesmo fundo escuro e a fonte Outfit do Noto
// (docs/DESIGN.md do projeto AppCanetas), por isso reaproveita as cores dele.

const FONTES =
  'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap';

export function CanetaLayout({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        color: noto.texto,
        fontFamily: noto.fonte,
        background: `radial-gradient(ellipse 120% 60% at 50% -10%, ${noto.auroraTopo} 0%, ${noto.fundo} 60%), ${noto.fundo}`,
      }}
    >
      <link rel="stylesheet" href={FONTES} precedence="default" />
      <nav
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          padding: '20px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
        }}
      >
        <a href="/caneta-em-dia" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: noto.texto }}>
          <img src="/caneta-em-dia-icon.png" alt="Caneta em Dia" width={36} height={36} style={{ width: "36px", height: "36px", borderRadius: '10px' }} />
          <span style={{ fontSize: '18px', fontWeight: 700 }}>Caneta em Dia</span>
        </a>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', flexWrap: 'wrap' }}>
          <a href="/caneta-em-dia" style={{ color: noto.apagado }}>O app</a>
          <a href="/caneta-em-dia/privacidade" style={{ color: noto.apagado }}>Privacidade</a>
          <a href="/caneta-em-dia/termos" style={{ color: noto.apagado }}>Termos</a>
          <a href="/produtos" style={{ color: noto.apagado }}>Outros produtos</a>
        </div>
      </nav>
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: '24px 24px 80px' }}>{children}</main>
      <footer
        style={{
          borderTop: `1px solid ${noto.bordaVidro}`,
          padding: '32px 24px',
          textAlign: 'center',
          fontSize: '13px',
          color: noto.apagado,
        }}
      >
        Caneta em Dia é um produto da Lematec LTDA · CNPJ 54.440.545/0001-48 ·{' '}
        <a href="mailto:lematec.sistemas@gmail.com" style={{ color: noto.verde }}>
          lematec.sistemas@gmail.com
        </a>
      </footer>
    </div>
  );
}

/**
 * Página de texto legal (Privacidade / Termos) no visual do Caneta em Dia. Letra de 16px (corpo 12)
 * e destaque nos itens que limitam direitos: Código de Defesa do Consumidor, art. 54, §§ 3º e 4º.
 */
export function CanetaDocumento({
  titulo,
  atualizacao,
  intro,
  itens,
}: {
  titulo: string;
  atualizacao: string;
  intro: ReactNode;
  itens: { titulo: string; texto: ReactNode; destaque?: boolean }[];
}) {
  return (
    <CanetaLayout>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '3px', color: noto.verde, marginTop: '24px' }}>
          CANETA EM DIA
        </div>
        <h1 style={{ fontSize: '36px', fontWeight: 800, margin: '8px 0' }}>{titulo}</h1>
        <p style={{ color: noto.apagado, fontSize: '14px', marginBottom: '24px' }}>{atualizacao}</p>
        <div style={{ color: noto.texto, lineHeight: 1.8, fontSize: '16px', marginBottom: '40px' }}>{intro}</div>
        {itens.map((item) => (
          <section
            key={item.titulo}
            style={{
              background: noto.vidro,
              border: item.destaque ? `2px solid ${noto.verde}` : `1px solid ${noto.bordaVidro}`,
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '16px',
            }}
          >
            <h2 style={{ fontSize: '17px', fontWeight: 700, color: noto.verde, marginBottom: '12px' }}>{item.titulo}</h2>
            <div
              style={{
                color: item.destaque ? noto.texto : noto.apagado,
                fontWeight: item.destaque ? 600 : 400,
                lineHeight: 1.75,
                fontSize: '16px',
              }}
            >
              {item.texto}
            </div>
          </section>
        ))}
      </div>
    </CanetaLayout>
  );
}
