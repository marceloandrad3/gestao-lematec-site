import { NotoDocumento, noto } from '@/components/noto/NotoLayout';

const link = { color: noto.verde };
const forte = { color: noto.texto };

export default function NotoTermos() {
  return (
    <NotoDocumento
      titulo="Termos de Uso do Noto"
      atualizacao="Última atualização: 7 de dezembro de 2026 — Versão 1.1"
      intro={
        <>
          Estes Termos regem o uso do aplicativo <strong style={forte}>Noto</strong>, fornecido pela{' '}
          <strong style={forte}>Lematec LTDA</strong> (CNPJ 54.440.545/0001-48) e distribuído pelo Google Play. Ao
          instalar ou usar o Noto, você concorda com estes Termos e com a{' '}
          <a href="/noto/privacidade" style={link}>Política de Privacidade do Noto</a>.
        </>
      }
      itens={[
        {
          titulo: '1. O que é o Noto',
          texto: (
            <>
              Aplicativo para músicos: leitor de cifras, repertório em pastas, afinador, busca e importação de cifras,
              diagramas de acordes, transposição e rolagem automática. As músicas e configurações ficam guardadas no seu
              aparelho.
            </>
          ),
        },
        {
          titulo: '2. Licença de uso',
          texto: (
            <>
              Ao adquirir o Noto no Google Play, você recebe uma licença pessoal, não exclusiva e intransferível para usar
              o app nos aparelhos vinculados à sua conta Google, conforme as regras do Google Play. O software não é
              vendido, apenas licenciado. Códigos promocionais emitidos pela Lematec dão a mesma licença.
            </>
          ),
        },
        {
          titulo: '3. Compra, preço e reembolso',
          texto: (
            <>
              O preço é o exibido no Google Play no momento da compra (pagamento único). O pagamento é processado pelo
              Google Play. Reembolsos seguem a{' '}
              <a href="https://support.google.com/googleplay/answer/2479637?hl=pt-BR" target="_blank" rel="noopener noreferrer" style={link}>
                política de reembolso do Google Play
              </a>; após 48 horas da compra, o pedido deve ser feito diretamente à Lematec pelo e-mail abaixo, sem
              prejuízo dos direitos previstos no Código de Defesa do Consumidor.
            </>
          ),
        },
        {
          titulo: '4. Verificação da licença',
          texto: (
            <>
              O Noto confirma, pelos serviços do Google Play, que foi adquirido de forma legítima. Cópias instaladas fora
              do Google Play podem ser bloqueadas e direcionadas à página do app na loja. Sem internet, o app funciona
              normalmente por até 30 dias; depois disso, pede conexão para confirmar a licença.{' '}
              <strong style={forte}>Nenhuma música ou dado é apagado</strong> por esse motivo.
            </>
          ),
        },
        {
          titulo: '5. Conteúdo de terceiros',
          texto: (
            <>
              Cifras, letras e partituras pertencem aos seus autores e titulares de direitos. A busca online exibe e
              importa conteúdo publicado por sites de terceiros, que são os responsáveis por ele; a Lematec não hospeda,
              não revisa e não garante esse conteúdo. Você é responsável pelo conteúdo que importa e deve usá-lo de forma
              pessoal e em respeito à lei de direitos autorais.
            </>
          ),
        },
        {
          titulo: '6. Condutas proibidas',
          texto: (
            <>
              É proibido: copiar, repassar ou distribuir o app ou seu arquivo de instalação; burlar a verificação de
              licença; descompilar, modificar ou fazer engenharia reversa do app, salvo quando a lei permitir; usar o app
              para fins ilegais.
            </>
          ),
        },
        {
          titulo: '7. Propriedade intelectual',
          texto: (
            <>
              O Noto — código, design, interface, nome e marca — pertence à Lematec LTDA. Estes Termos não transferem
              nenhum desses direitos a você.
            </>
          ),
        },
        {
          titulo: '8. Guarda dos dados e backup: responsabilidade do usuário',
          texto: (
            <>
              Suas músicas, pastas, PDFs e ajustes ficam <strong style={forte}>exclusivamente no seu aparelho</strong>,
              sob sua guarda e controle. A Lematec <strong style={forte}>não tem acesso, não guarda cópia e não tem
              meios de recuperar</strong> esses dados.
              <br /><br />
              É de <strong style={forte}>responsabilidade exclusiva do usuário</strong>: fazer backups regulares (o app
              oferece backup manual e automático), guardar cópias desses backups em outro local (computador, nuvem ou
              outro aparelho) e cuidar da segurança do aparelho.
              <br /><br />
              A Lematec <strong style={forte}>não se responsabiliza</strong> por perda, apagamento ou corrupção de dados
              causados por culpa exclusiva do usuário ou de terceiros (Código de Defesa do Consumidor, art. 12, § 3º,
              III, e art. 14, § 3º, II), incluindo, entre outros: falta de backup; desinstalar o app ou limpar os dados
              dele; restauração de fábrica ou formatação do aparelho; perda, roubo, quebra, defeito ou troca do aparelho
              ou do cartão de memória; atualizações do Android ou ações de outros aplicativos; apagar, mover ou alterar
              arquivos de backup; restaurar um backup antigo ou de outra origem; uso do app em aparelho modificado
              (root) ou fora das condições previstas pelo fabricante.
            </>
          ),
        },
        {
          titulo: '9. Garantias e responsabilidade',
          texto: (
            <>
              O Noto é fornecido no estado em que se encontra. A Lematec se esforça para mantê-lo funcionando bem, mas não
              garante funcionamento ininterrupto, compatibilidade com todos os aparelhos ou disponibilidade dos sites de
              terceiros usados pela busca. Na extensão permitida pela lei, a responsabilidade da Lematec fica limitada ao
              valor pago pelo app, ressalvados os direitos garantidos pelo Código de Defesa do Consumidor.
            </>
          ),
        },
        {
          titulo: '10. Atualizações e alterações',
          texto: (
            <>
              O app pode receber atualizações pelo Google Play, com mudanças ou remoção de funções. Estes Termos podem ser
              alterados; a versão vigente, com data, fica sempre em{' '}
              <a href="https://gestaolematec.com.br/noto/termos" style={link}>gestaolematec.com.br/noto/termos</a>.
            </>
          ),
        },
        {
          titulo: '11. Lei aplicável e foro',
          texto: <>Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de João Pessoa – PB, ressalvado o direito do consumidor de propor ação no foro do seu domicílio.</>,
        },
        {
          titulo: '12. Contato',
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
