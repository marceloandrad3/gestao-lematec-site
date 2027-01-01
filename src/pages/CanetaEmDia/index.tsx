import { CanetaLayout } from '@/components/caneta/CanetaLayout';
import { noto } from '@/components/noto/NotoLayout';

const FUNCOES = [
  { titulo: 'Lembrete da aplicação', texto: 'Aviso no dia e horário que você cadastrou e um segundo aviso se não houver registro. Depende das permissões e dos ajustes do dispositivo.' },
  { titulo: 'Locais de aplicação', texto: 'Você marca onde aplicou, e o app mostra o último local registrado.' },
  { titulo: 'Progresso', texto: 'Gráficos do peso, das medidas e das doses, com a meta que você ou seu médico definiu.' },
  { titulo: 'Sintomas', texto: 'Anotados junto com a aplicação, com a intensidade.' },
  { titulo: 'Receita e consulta', texto: 'Aviso antes de a receita vencer e na véspera da consulta.' },
  { titulo: 'Caneta em uso', texto: 'Quantas doses restam, quando ela acaba e quando começa a próxima.' },
  { titulo: 'Relatório em PDF', texto: 'Linha do tempo e tabela com aplicações, doses, peso, medidas, sintomas e treinos do período, para levar à consulta. A altura é opcional.' },
  { titulo: 'Widgets', texto: 'Próxima aplicação, peso e resumo do dia na tela inicial do dispositivo.' },
  { titulo: 'Seus dados são seus', texto: 'Sem cadastro: seus registros ficam só no dispositivo. Corrija ou apague quando quiser. Quem comprou o app pode fazer backup.' },
];

export default function CanetaEmDiaPage() {
  return (
    <CanetaLayout>
      <section style={{ textAlign: 'center', padding: '48px 0 56px' }}>
        <img
          src="/caneta-em-dia-icon.png"
          alt="Ícone do Caneta em Dia"
          width={112}
          height={112}
          style={{ width: "112px", height: "112px", margin: "0 auto", borderRadius: "28px", boxShadow: '0 0 60px rgba(143,214,75,0.35)' }}
        />
        <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '4px', color: noto.verde, marginTop: '28px' }}>
          DIÁRIO DE TRATAMENTO · ANDROID
        </div>
        <h1 style={{ fontSize: 'clamp(40px, 8vw, 64px)', fontWeight: 800, margin: '12px 0 16px', lineHeight: 1.05 }}>
          Caneta em Dia
        </h1>
        <p style={{ fontSize: '19px', color: noto.apagado, maxWidth: '560px', margin: '0 auto', lineHeight: 1.6 }}>
          Um diário para quem faz tratamento com canetas de GLP-1: organiza, lembra e mostra o seu progresso.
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
          <div style={{ fontFamily: noto.mono, fontSize: '12px', letterSpacing: '2px', color: noto.apagado }}>
            SEM CADASTRO · SEM ANÚNCIOS · DADOS SÓ NO DISPOSITIVO
          </div>
          <span
            aria-disabled="true"
            title="O Caneta em Dia ainda não foi publicado no Google Play"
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
        <p style={{ maxWidth: '680px', margin: '0 auto 24px' }}>
          O Caneta em Dia não é um dispositivo médico e não diagnostica, trata, cura ou previne nenhuma condição. Ele não
          sugere nem ajusta doses. Procure um profissional de saúde para orientação, diagnóstico ou tratamento.
        </p>
        <a href="/caneta-em-dia/privacidade" style={{ color: noto.verde }}>Política de Privacidade</a>
        {' · '}
        <a href="/caneta-em-dia/termos" style={{ color: noto.verde }}>Termos de Uso</a>
      </section>
    </CanetaLayout>
  );
}
