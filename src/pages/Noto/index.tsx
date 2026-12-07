import { NotoLayout, noto } from '@/components/noto/NotoLayout';

const FUNCOES = [
  { titulo: 'Leitor de cifras', texto: 'Cifra limpa, com os diagramas de todos os acordes da música.' },
  { titulo: 'Repertório em pastas', texto: 'Monte o show na ordem em que vai tocar.' },
  { titulo: 'Afinador', texto: 'Afine o violão direto no app, pelo microfone.' },
  { titulo: 'Busca de cifras', texto: 'Procure a música na internet e traga a cifra para o seu repertório.' },
  { titulo: 'Importação de PDF', texto: 'Traga suas cifras em PDF, com os diagramas de acordes.' },
  { titulo: 'Transposição e capotraste', texto: 'Mude o tom e ajuste o capotraste em segundos.' },
  { titulo: 'Rolagem automática', texto: 'A cifra rola sozinha enquanto você toca.' },
  { titulo: 'Pedal de virar página', texto: 'Use um pedal Bluetooth e mantenha as mãos no instrumento.' },
  { titulo: 'Funciona sem internet', texto: 'Suas músicas ficam no tablet ou celular, prontas para o palco.' },
  { titulo: 'Tema escuro e claro', texto: 'Escuro para o palco, claro para o ensaio.' },
  { titulo: 'Backup', texto: 'Guarde uma cópia do seu repertório quando quiser.' },
];

export default function NotoPage() {
  return (
    <NotoLayout>
      <section style={{ textAlign: 'center', padding: '48px 0 56px' }}>
        <img
          src="/noto-icon.png"
          alt="Ícone do Noto"
          width={112}
          height={112}
          style={{ width: "112px", height: "112px", margin: "0 auto", borderRadius: "28px", boxShadow: '0 0 60px rgba(143,214,75,0.35)' }}
        />
        <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '4px', color: noto.verde, marginTop: '28px' }}>
          APP PARA MÚSICOS · ANDROID
        </div>
        <h1 style={{ fontSize: 'clamp(40px, 8vw, 64px)', fontWeight: 800, margin: '12px 0 16px', lineHeight: 1.05 }}>
          Noto
        </h1>
        <p style={{ fontSize: '19px', color: noto.apagado, maxWidth: '560px', margin: '0 auto', lineHeight: 1.6 }}>
          Suas cifras, seu repertório e seu afinador num só app — feito para o palco.
        </p>

        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '14px',
            marginTop: '36px',
            padding: '24px 32px',
            borderRadius: '20px',
            background: noto.vidro,
            border: `1px solid ${noto.bordaVidro}`,
          }}
        >
          <div style={{ fontSize: '40px', fontWeight: 800, color: noto.verde }}>R$ 49,99</div>
          <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '2px', color: noto.apagado }}>
            PAGAMENTO ÚNICO · SEM ASSINATURA · SEM ANÚNCIOS
          </div>
          <span
            aria-disabled="true"
            title="O Noto ainda não foi publicado no Google Play"
            style={{
              marginTop: '6px',
              padding: '12px 24px',
              borderRadius: '12px',
              background: `linear-gradient(135deg, ${noto.verdeClaro}, ${noto.verde})`,
              color: noto.sobreVerde,
              fontWeight: 700,
              fontSize: '15px',
              opacity: 0.6,
              cursor: 'not-allowed',
            }}
          >
            Em breve no Google Play
          </span>
        </div>
      </section>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {FUNCOES.map((f) => (
          <div
            key={f.titulo}
            style={{
              background: noto.vidro,
              border: `1px solid ${noto.bordaVidro}`,
              borderRadius: '16px',
              padding: '22px',
            }}
          >
            <div style={{ width: '8px', height: '8px', borderRadius: '4px', background: noto.verde, marginBottom: '14px', boxShadow: `0 0 12px ${noto.verde}` }} />
            <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>{f.titulo}</h2>
            <p style={{ color: noto.apagado, fontSize: '14.5px', lineHeight: 1.6 }}>{f.texto}</p>
          </div>
        ))}
      </section>

      <section style={{ textAlign: 'center', marginTop: '56px', color: noto.apagado, fontSize: '14px', lineHeight: 1.8 }}>
        Sem cadastro, sem login e sem anúncios: suas músicas ficam no seu aparelho.
        <br />
        <a href="/noto/privacidade" style={{ color: noto.verde }}>Política de Privacidade</a>
        {' · '}
        <a href="/noto/termos" style={{ color: noto.verde }}>Termos de Uso</a>
      </section>
    </NotoLayout>
  );
}
