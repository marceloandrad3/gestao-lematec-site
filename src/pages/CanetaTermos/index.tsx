import { CanetaDocumento } from '@/components/caneta/CanetaLayout';
import { noto } from '@/components/noto/NotoLayout';

const link = { color: noto.verde };
const forte = { color: noto.texto };

export default function CanetaTermos() {
  return (
    <CanetaDocumento
      titulo="Termos de Uso do Caneta em Dia"
      atualizacao="Última atualização: 25 de dezembro de 2026. Versão 1.0."
      intro={
        <>
          Estes Termos regem o uso do aplicativo <strong style={forte}>Caneta em Dia</strong>, fornecido pela{' '}
          <strong style={forte}>Lematec LTDA</strong> (CNPJ 54.440.545/0001-48) e distribuído pelo Google Play. Ao
          instalar ou usar o app, você concorda com estes Termos e com a{' '}
          <a href="/caneta-em-dia/privacidade" style={link}>Política de Privacidade do Caneta em Dia</a>.
        </>
      }
      itens={[
        {
          titulo: '1. O que é o Caneta em Dia',
          texto: (
            <>
              Um diário pessoal para quem faz tratamento com canetas de GLP-1. Registra aplicações, peso, medidas,
              sintomas, água, proteína, receita, consultas e gastos, mostra o histórico e envia lembretes.
            </>
          ),
        },
        {
          titulo: '2. O app não substitui o seu médico',
          texto: (
            <>
              O Caneta em Dia <strong style={forte}>não é um dispositivo médico</strong> e não diagnostica, trata, cura ou
              previne nenhuma condição. Ele não sugere, calcula nem ajusta doses e não orienta o que fazer com uma
              aplicação não registrada. A dose é a que você digita a partir da receita. Em caso de dúvida, consulte a bula
              ou o seu médico. Procure um profissional de saúde para orientação, diagnóstico ou tratamento e, em caso de
              mal-estar forte, atendimento médico.
            </>
          ),
        },
        {
          titulo: '3. Medicamentos e marcas',
          texto: (
            <>
              O app não vende, não anuncia e não indica onde comprar medicamentos. Os nomes de medicamentos aparecem só
              para você identificar o seu, a partir de listas públicas da Anvisa, e pertencem aos seus titulares, que não
              têm ligação com a Lematec. Estar na lista não é recomendação de uso.
            </>
          ),
        },
        {
          titulo: '4. Lembretes',
          texto: (
            <>
              Os lembretes dependem das permissões de notificação e de alarme, da bateria e das configurações do celular,
              e podem atrasar ou não chegar se elas forem negadas ou se o sistema encerrar o app. A tela Garantir
              lembretes ajuda a conferir esses itens. Não use o app como única forma de lembrar do tratamento.
            </>
          ),
        },
        {
          titulo: '5. Licença de uso',
          texto: (
            <>
              Você recebe uma licença pessoal, não exclusiva e intransferível para usar o app, conforme as regras do
              Google Play. É proibido copiar ou distribuir o arquivo de instalação, modificar o app ou fazer engenharia
              reversa, salvo quando a lei permitir, e usá-lo para fins ilegais.
            </>
          ),
        },
        {
          titulo: '6. Propriedade intelectual',
          texto: (
            <>
              O código, o design, a interface, o nome e a marca do Caneta em Dia pertencem à Lematec LTDA. Os registros que
              você faz são seus.
            </>
          ),
        },
        {
          titulo: '7. Guarda dos dados',
          texto: (
            <>
              Os dados ficam <strong style={forte}>somente no seu celular</strong>. A Lematec não tem acesso, não guarda
              cópia e não tem meios de recuperá-los. Desinstalar o app, limpar os dados dele, formatar, perder ou trocar o
              celular apaga os registros. Para guardar uma cópia, use Ajustes, Exportar dados; as fotos não vão nesse
              arquivo.
            </>
          ),
        },
        {
          titulo: '8. Garantias e responsabilidade',
          texto: (
            <>
              A Lematec se esforça para manter o app funcionando bem, mas não garante funcionamento ininterrupto nem
              compatibilidade com todos os aparelhos. Nada nestes Termos limita os direitos garantidos pelo Código de
              Defesa do Consumidor.
            </>
          ),
        },
        {
          titulo: '9. Atualizações e alterações',
          texto: (
            <>
              O app pode receber atualizações pelo Google Play. Estes Termos podem ser alterados; a versão vigente, com
              data, fica sempre em{' '}
              <a href="https://gestaolematec.com.br/caneta-em-dia/termos" style={link}>
                gestaolematec.com.br/caneta-em-dia/termos
              </a>.
            </>
          ),
        },
        {
          titulo: '10. Lei aplicável e foro',
          texto: (
            <>
              Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de João Pessoa – PB,
              ressalvado o direito do consumidor de propor ação no foro do seu domicílio.
            </>
          ),
        },
        {
          titulo: '11. Contato',
          texto: (
            <>
              Lematec LTDA — Avenida Guarabira, 932, CXPST 215, Manaíra, João Pessoa – PB, CEP 58038-142 —{' '}
              <a href="mailto:lematec.sistemas@gmail.com" style={link}>lematec.sistemas@gmail.com</a>
            </>
          ),
        },
      ]}
    />
  );
}
