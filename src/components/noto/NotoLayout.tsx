import type { ReactNode } from 'react';

/**
 * Identidade visual do Noto (tema escuro "Aurora Glass" do app):
 * fundo quase preto, aurora verde no topo, vidro translúcido e o verde
 * do acorde (#8FD64B). Fontes: Outfit (texto) e JetBrains Mono (rótulos).
 * Valores copiados de packages/app/src/theme/tokens.ts do Noto.
 */
export const noto = {
  fundo: '#050605',
  auroraTopo: '#10221C',
  verde: '#8FD64B',
  verdeClaro: '#B6F07A',
  verdeSuave: '#D6F5A8',
  sinal: '#2DD4BF',
  texto: '#EEF0EE',
  apagado: 'rgba(238,240,238,0.6)',
  vidro: 'rgba(255,255,255,0.055)',
  bordaVidro: 'rgba(143,214,75,0.14)',
  bordaCard: 'rgba(255,255,255,0.12)',
  sobreVerde: '#0A0B0A',
  fonte: "'Outfit', system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, monospace",
};

const FONTES =
  'https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap';

export function NotoLayout({ children }: { children: ReactNode }) {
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
        <a href="/noto" style={{ display: 'flex', alignItems: 'center', gap: '10px', color: noto.texto }}>
          <img src="/noto-icon.png" alt="Noto" width={36} height={36} style={{ width: "36px", height: "36px", borderRadius: '10px' }} />
          <span style={{ fontSize: '18px', fontWeight: 700 }}>Noto</span>
        </a>
        <div style={{ display: 'flex', gap: '20px', fontSize: '14px', flexWrap: 'wrap' }}>
          <a href="/noto" style={{ color: noto.apagado }}>O app</a>
          <a href="/noto/privacidade" style={{ color: noto.apagado }}>Privacidade</a>
          <a href="/noto/termos" style={{ color: noto.apagado }}>Termos</a>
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
        Noto é um produto da Lematec LTDA · CNPJ 54.440.545/0001-48 ·{' '}
        <a href="mailto:lematec.sistemas@gmail.com" style={{ color: noto.verde }}>
          lematec.sistemas@gmail.com
        </a>
      </footer>
    </div>
  );
}

/** Página de texto legal (Privacidade / Termos) no visual do Noto. */
export function NotoDocumento({
  titulo,
  atualizacao,
  intro,
  itens,
}: {
  titulo: string;
  atualizacao: string;
  intro: ReactNode;
  itens: { titulo: string; texto: ReactNode }[];
}) {
  return (
    <NotoLayout>
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '3px', color: noto.verde, marginTop: '24px' }}>
          NOTO
        </div>
        <h1 style={{ fontSize: '36px', fontWeight: 800, margin: '8px 0' }}>{titulo}</h1>
        <p style={{ color: noto.apagado, fontSize: '14px', marginBottom: '24px' }}>{atualizacao}</p>
        <div style={{ color: noto.texto, lineHeight: 1.8, fontSize: '15px', marginBottom: '40px' }}>{intro}</div>
        {itens.map((item) => (
          <section
            key={item.titulo}
            style={{
              background: noto.vidro,
              border: `1px solid ${noto.bordaVidro}`,
              borderRadius: '16px',
              padding: '24px',
              marginBottom: '16px',
            }}
          >
            <h2 style={{ fontSize: '17px', fontWeight: 700, color: noto.verde, marginBottom: '12px' }}>{item.titulo}</h2>
            <div style={{ color: noto.apagado, lineHeight: 1.85, fontSize: '14.5px' }}>{item.texto}</div>
          </section>
        ))}
      </div>
    </NotoLayout>
  );
}
