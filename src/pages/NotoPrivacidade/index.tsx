import { NotoDocumento, noto } from '@/components/noto/NotoLayout';

const link = { color: noto.verde };
const forte = { color: noto.texto };

export default function NotoPrivacidade() {
  return (
    <NotoDocumento
      titulo="Política de Privacidade do Noto"
      atualizacao="Última atualização: 12 de dezembro de 2026 — Versão 1.3"
      intro={
        <>
          Esta Política de Privacidade explica como o aplicativo <strong style={forte}>Noto</strong> (Android),
          desenvolvido pela <strong style={forte}>Lematec LTDA</strong>, acessa, coleta, usa, compartilha, protege,
          guarda e exclui dados. Em resumo: o Noto <strong style={forte}>não exige cadastro nem login</strong>,{' '}
          <strong style={forte}>não exibe anúncios</strong>, <strong style={forte}>não vende dados</strong> e guarda
          suas músicas, pastas e ajustes <strong style={forte}>somente no seu aparelho</strong>.
        </>
      }
      itens={[
        {
          titulo: '1. Quem é o responsável (controlador)',
          texto: (
            <>
              Lematec LTDA — CNPJ 54.440.545/0001-48 — Avenida Guarabira, 932, CXPST 215, Manaíra, João Pessoa – PB,
              CEP 58038-142, Brasil. Contato de privacidade:{' '}
              <a href="mailto:lematec.sistemas@gmail.com" style={link}>lematec.sistemas@gmail.com</a>. Esta Política
              segue a Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018) e a política de Dados do Usuário do Google
              Play.
            </>
          ),
        },
        {
          titulo: '2. O que fica no seu aparelho',
          texto: (
            <>
              Cifras, letras, PDFs importados, pastas de repertório, preferências do app e o banco de acordes ficam gravados apenas na memória interna do seu aparelho. A Lematec{' '}
              <strong style={forte}>não recebe, não acessa e não guarda cópia</strong> desses dados.
            </>
          ),
        },
        {
          titulo: '3. Microfone (afinador)',
          texto: (
            <>
              O afinador usa o microfone, somente depois que você concede a permissão e somente enquanto a tela do
              afinador está aberta. O som é analisado em tempo real, no próprio aparelho, apenas para identificar a nota
              tocada. O áudio <strong style={forte}>não é gravado, não é armazenado e não é enviado</strong> a ninguém.
              Você pode retirar a permissão a qualquer momento nas configurações do Android.
            </>
          ),
        },
        {
          titulo: '4. Arquivos que você escolhe',
          texto: (
            <>
              O Noto só acessa a pasta Documents/Noto, que você autoriza uma vez na tela do Android, e as pastas e arquivos que
              você selecionar no seletor de arquivos do Android. Ao importar um PDF ou restaurar um backup, o conteúdo é
              processado e guardado no aparelho.
            </>
          ),
        },
        {
          titulo: '5. Reconhecimento de texto (ML Kit do Google)',
          texto: (
            <>
              Para ler o texto de PDFs, o Noto usa o ML Kit, do Google. O reconhecimento é feito no aparelho e o conteúdo
              do documento não é enviado. Segundo a documentação do Google, o ML Kit coleta informações técnicas — dados
              do aparelho (fabricante, modelo, versão do sistema), nome e versão do app, identificadores por instalação e
              métricas de desempenho — usadas pelo Google para diagnóstico e análise de uso. Detalhes:{' '}
              <a href="https://developers.google.com/ml-kit/android-data-disclosure" target="_blank" rel="noopener noreferrer" style={link}>
                divulgação de dados do ML Kit
              </a>.
            </>
          ),
        },
        {
          titulo: '6. Busca de cifras na internet',
          texto: (
            <>
              Quando você usa a busca online, o termo digitado (nome da música e/ou do artista) é enviado a sites de
              cifras de terceiros, e o Noto abre as páginas desses sites para trazer a cifra escolhida. Como em qualquer
              acesso à internet, esses sites recebem dados técnicos da conexão (como endereço IP e informações do
              navegador interno) e podem usar cookies, conforme as políticas de privacidade de cada um. A Lematec não
              recebe esses dados. A busca só acontece quando você a usa.
            </>
          ),
        },
        {
          titulo: '7. Compra e verificação de licença',
          texto: (
            <>
              A compra do Noto é feita e processada pelo <strong style={forte}>Google Play</strong>. A Lematec não recebe
              dados do seu cartão ou forma de pagamento; recebe do Google apenas os relatórios de vendas previstos no
              Google Play Console. Para confirmar que o app foi adquirido pelo Google Play, o Noto usa os serviços de
              proteção e de integridade do Google Play (Play Integrity), que podem processar informações do aparelho, do
              app e da sua conta Google conforme a{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={link}>
                Política de Privacidade do Google
              </a>. A resposta dessa verificação, gerada pelo Google, é conferida por um servidor da Lematec hospedado no
              Google Cloud. Quando há uma compra, o comprovante enviado pelo Google Play é conferido junto ao Google e{' '}
              <strong style={forte}>não é guardado</strong>.
              <br />
              <br />
              <strong style={forte}>Teste grátis de 30 dias:</strong> para que cada aparelho use o teste uma única vez, o
              servidor guarda apenas um código derivado do identificador do aparelho (Android ID), transformado de forma
              irreversível (hash com chave secreta) — o identificador em si não é gravado — e a data de início do teste.
              O Google Play também registra, pelo recurso de integridade, que o teste já foi usado naquele aparelho.
              Esses registros não contêm seu nome, e-mail, músicas ou qualquer conteúdo do app.
              <br />
              <br />
              Sem internet, o Noto continua funcionando por até 7 dias durante o teste grátis e por até 30 dias depois da
              compra; depois disso pede conexão para confirmar a licença — nenhuma música é apagada.
            </>
          ),
        },
        {
          titulo: '8. Backup',
          texto: (
            <>
              O backup gera um arquivo .zip com suas músicas, pastas e ajustes e o grava em uma pasta do seu aparelho
              (por padrão, a pasta Documents/Noto, ou outra que você escolher). O Noto não envia o backup para nenhum servidor.
              Se você copiar esse arquivo para uma nuvem ou outro aparelho, isso é feito por você, com o serviço de sua
              escolha.
            </>
          ),
        },
        {
          titulo: '9. Outras permissões',
          texto: (
            <>
              <strong style={forte}>Alterar configurações do sistema:</strong> usada só para ajustar o brilho da tela
              quando você pede. <strong style={forte}>Vibração:</strong> resposta ao toque.{' '}
              <strong style={forte}>Pedal de virar página:</strong> o Noto só recebe o comando do pedal para avançar ou
              voltar a página. Nenhuma dessas permissões coleta dados.
            </>
          ),
        },
        {
          titulo: '10. Com quem os dados são compartilhados',
          texto: (
            <>
              Somente: (a) <strong style={forte}>Google</strong> — Google Play (compra, proteção e verificação de
              licença), ML Kit (informações técnicas descritas no item 5) e Google Cloud (servidor de verificação); (b){' '}
              <strong style={forte}>sites de cifras de terceiros</strong>, apenas quando você usa a busca online (item 6);
              (c) autoridades, quando exigido por lei. A Lematec <strong style={forte}>não vende</strong> dados e não os
              usa para publicidade.
            </>
          ),
        },
        {
          titulo: '11. Segurança',
          texto: (
            <>
              Seus dados ficam no armazenamento interno do app, protegido pelo sistema Android. As comunicações com o
              Google, com o servidor de verificação e com os sites de cifras usam conexão criptografada (HTTPS). Nenhum
              sistema é 100% seguro; recomendamos manter o Android atualizado e fazer backups.
            </>
          ),
        },
        {
          titulo: '12. Retenção e exclusão',
          texto: (
            <>
              Os dados ficam no aparelho enquanto você os mantiver. Você pode apagar músicas e pastas dentro do app, ou
              apagar tudo em <strong style={forte}>Configurações do Android → Apps → Noto → Armazenamento → Limpar
              dados</strong>, ou desinstalando o app. Arquivos de backup ficam na pasta escolhida até você apagá-los. O
              Noto não tem conta de usuário, e a Lematec não mantém cópias das suas músicas, pastas ou ajustes. O único
              registro guardado pela Lematec é o do teste grátis descrito no item 7 (código do aparelho e data de início),
              mantido para impedir que o teste seja repetido; você pode pedir a exclusão dele pelo contato do item 13. A
              guarda dos dados e os backups são de responsabilidade do usuário (ver{' '}
              <a href="/noto/termos" style={link}>Termos de Uso, item 8</a>). Dados tratados pelo Google seguem os prazos da política do Google.
            </>
          ),
        },
        {
          titulo: '13. Seus direitos (LGPD)',
          texto: (
            <>
              Você tem direito a confirmação, acesso, correção, eliminação, portabilidade e informação sobre
              compartilhamento. Solicitações:{' '}
              <a href="mailto:lematec.sistemas@gmail.com" style={link}>lematec.sistemas@gmail.com</a> — resposta em até 15
              dias. Reclamações também podem ser feitas à ANPD:{' '}
              <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer" style={link}>www.gov.br/anpd</a>.
            </>
          ),
        },
        {
          titulo: '14. Alterações desta Política',
          texto: (
            <>
              Mudanças serão publicadas nesta página, com nova data e versão. A versão vigente fica sempre em{' '}
              <a href="https://gestaolematec.com.br/noto/privacidade" style={link}>gestaolematec.com.br/noto/privacidade</a>.
            </>
          ),
        },
      ]}
    />
  );
}
