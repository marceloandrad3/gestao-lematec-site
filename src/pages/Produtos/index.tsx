import { noto } from '@/components/noto/NotoLayout';

export default function Produtos() {
  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: '#e2e8f0' }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap"
        precedence="default"
      />
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '80px 24px' }}>
        <a href="/" style={{ color: '#facc15', textDecoration: 'none', fontSize: '14px' }}>← Voltar ao início</a>
        <h1 style={{ fontSize: '36px', fontWeight: 800, color: '#f8fafc', margin: '32px 0 8px' }}>Outros produtos</h1>
        <p style={{ color: '#64748b', marginBottom: '48px' }}>Outros aplicativos desenvolvidos pela Lematec.</p>

        <a
          href="/noto"
          style={{
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
            flexWrap: 'wrap',
            padding: '28px',
            borderRadius: '20px',
            textDecoration: 'none',
            color: noto.texto,
            fontFamily: noto.fonte,
            background: `radial-gradient(ellipse 120% 120% at 0% 0%, ${noto.auroraTopo} 0%, ${noto.fundo} 70%)`,
            border: `1px solid ${noto.bordaVidro}`,
          }}
        >
          <img src="/noto-icon.png" alt="Noto" width={88} height={88} style={{ width: "88px", height: "88px", borderRadius: '22px', boxShadow: '0 0 40px rgba(143,214,75,0.3)' }} />
          <div style={{ flex: '1 1 280px' }}>
            <div style={{ fontFamily: noto.mono, fontSize: '11px', letterSpacing: '3px', color: noto.verde }}>APP PARA MÚSICOS · ANDROID</div>
            <div style={{ fontSize: '28px', fontWeight: 800, margin: '6px 0' }}>Noto</div>
            <div style={{ color: noto.apagado, fontSize: '15px', lineHeight: 1.6 }}>
              Leitor de cifras, repertório e afinador num só app — feito para o palco.
            </div>
          </div>
          <div style={{ color: noto.verde, fontWeight: 700, fontSize: '15px' }}>Conhecer o Noto →</div>
        </a>

        <a
          href="/caneta-em-dia"
          style={{
            display: 'flex',
            gap: '24px',
            alignItems: 'center',
            flexWrap: 'wrap',
            marginTop: '24px',
            padding: '28px',
            borderRadius: '20px',
            textDecoration: 'none',
            color: noto.texto,
            fontFamily: noto.fonte,
            background: `radial-gradient(ellipse 120% 120% at 0% 0%, ${noto.auroraTopo} 0%, ${noto.fundo} 70%)`,
            border: `1px solid ${noto.bordaVidro}`,
          }}
        >
          <img src="/caneta-em-dia-icon.png" alt="Caneta em Dia" width={88} height={88} style={{ width: "88px", height: "88px", borderRadius: '22px', boxShadow: '0 0 40px rgba(143,214,75,0.3)' }} />
          <div style={{ flex: '1 1 280px' }}>
            <div style={{ fontFamily: noto.mono, fontSize: '11px', letterSpacing: '3px', color: noto.verde }}>DIÁRIO DE TRATAMENTO · ANDROID</div>
            <div style={{ fontSize: '28px', fontWeight: 800, margin: '6px 0' }}>Caneta em Dia</div>
            <div style={{ color: noto.apagado, fontSize: '15px', lineHeight: 1.6 }}>
              Um diário para quem faz tratamento com canetas de GLP-1: organiza, lembra e mostra o progresso.
            </div>
          </div>
          <div style={{ color: noto.verde, fontWeight: 700, fontSize: '15px' }}>Conhecer o Caneta em Dia →</div>
        </a>
      </div>
    </div>
  );
}
