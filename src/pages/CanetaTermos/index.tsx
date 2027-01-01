import { CanetaDocumento } from '@/components/caneta/CanetaLayout';

// Mesmo texto do app (strings terms_* do projeto AppCanetas).
// Ao mudar aqui, mudar também no app, com nova data e versão.
const ITENS = [
  {
    titulo: '1. O que é o app',
    texto: 'O Caneta em Dia é um diário pessoal de organização. Ele guarda o que você digita, mostra isso em listas, gráficos e relatório e envia lembretes. É só isso que ele se propõe a fazer. O app não promete resultado, perda de peso nem êxito do tratamento.',
  },
  {
    titulo: '2. O app não é serviço de saúde',
    texto: 'O Caneta em Dia não é um dispositivo médico e não diagnostica, trata, cura ou previne nenhuma condição. Ele não presta serviço médico, de enfermagem, de farmácia nem de nutrição, e nenhum profissional acompanha os seus registros. O app não sugere, não calcula e não ajusta doses. Não use o app para decidir começar, mudar, pular, repetir ou parar o tratamento. Siga a receita, a bula e a orientação do seu médico. Em caso de dúvida, fale com um profissional de saúde.',
    destaque: true,
  },
  {
    titulo: '3. Emergências',
    texto: 'O app não monitora a sua saúde e não avisa ninguém se você passar mal. Em caso de dor abdominal forte e persistente, reação alérgica ou qualquer mal-estar forte, procure atendimento médico na hora ou ligue para o SAMU, no 192.',
    destaque: true,
  },
  {
    titulo: '4. O que fica por sua conta',
    texto: 'Você é responsável por conferir o que digita, como medicamento, dose, unidade, dias, horários e validade da receita. Gráficos, médias, contagens e o relatório são contas feitas com o que você digitou, sem avaliação clínica: confira antes de mostrar ao médico. O local da aplicação é o que você marcar. O app não indica onde aplicar.',
    destaque: true,
  },
  {
    titulo: '5. Lembretes podem falhar',
    texto: 'Os lembretes dependem das permissões, da bateria, do som, do relógio e dos ajustes do dispositivo, e o fabricante ou o Android podem atrasar ou bloquear os avisos. Por isso, um aviso pode chegar atrasado ou não chegar. A tela Garantir lembretes ajuda a conferir esses itens. Não use o app como única forma de lembrar do tratamento.',
    destaque: true,
  },
  {
    titulo: '6. Guarda dos dados',
    texto: 'Os seus registros ficam somente no seu dispositivo. A Lematec não acessa, não guarda cópia e não tem como recuperar os registros. Desinstalar o app, limpar os dados, formatar, perder ou trocar o dispositivo apaga tudo. Quem comprou o app pode fazer cópias em Ajustes, Exportar backup, e trazê-las de volta em Restaurar backup. O arquivo leva os registros, as fotos e os ajustes e não tem senha: guarde em lugar seguro, fora do dispositivo.',
    destaque: true,
  },
  {
    titulo: '7. Idade',
    texto: 'O app é destinado a pessoas com 18 anos ou mais. Ao usar o app, você declara ter essa idade.',
    destaque: true,
  },
  {
    titulo: '8. Medicamentos e marcas',
    texto: 'O app não vende, não anuncia e não indica onde comprar medicamentos. A lista de nomes vem de dados públicos da Anvisa e serve só para você identificar o seu. Ela pode estar incompleta ou desatualizada, e estar nela não é recomendação de uso. As marcas pertencem aos seus donos, que não têm ligação com a Lematec.',
  },
  {
    titulo: '9. Licença e uso permitido',
    texto: 'Você recebe uma licença pessoal, não exclusiva e intransferível para usar o app conforme as regras do Google Play. O app é para uso pessoal, e não para acompanhamento de pacientes por clínicas ou profissionais. É proibido distribuir cópias, modificar o app ou fazer engenharia reversa, salvo quando a lei permitir, e usá-lo para fins ilegais. O código, o design, o nome e a marca são da Lematec. Os registros que você faz são seus.',
  },
  {
    titulo: '10. Preço e reembolso',
    texto: 'O app é grátis por 15 dias, contados da primeira abertura com internet, uma vez por dispositivo. Depois, para fazer novos registros, é preciso comprar o app, em um pagamento único, sem assinatura. Sem a compra, você continua vendo, corrigindo e apagando o que já registrou, e os lembretes e o relatório continuam. Exportar e restaurar backup é só para quem comprou, também durante o teste. O preço aparece no app e no Google Play antes da compra. Durante o teste, o app precisa de internet de tempos em tempos. Depois da compra, ele funciona naquele dispositivo sem internet e sem prazo. Para reinstalar ou trocar de dispositivo, é preciso internet e a mesma conta do Google. Quando houver versão nova, o app pode exigir a atualização pelo Google Play para continuar funcionando. O pagamento e o reembolso seguem as regras do Google Play, sem prejuízo dos direitos do Código de Defesa do Consumidor.',
  },
  {
    titulo: '11. Responsabilidade',
    texto: 'A Lematec responde pelo app na forma da lei. Ela não responde por danos quando ficar provado que o defeito não existe ou que o dano veio de culpa exclusiva sua ou de terceiros (Código de Defesa do Consumidor, art. 12, § 3º, e art. 14, § 3º), nem por caso fortuito ou força maior (Código Civil, art. 393). Podem ser exemplos, conforme o caso: dado digitado errado; decisão de tratamento tomada sem orientação profissional; permissão negada ou ajuste do dispositivo que bloqueia avisos; falta de cópia dos dados; perda, defeito ou acesso ao dispositivo por outra pessoa; app modificado ou instalado fora do Google Play; defeito, falta ou efeito do medicamento, que cabem ao fabricante e a quem o vendeu ou receitou. Nada nestes Termos retira ou reduz direitos que a lei garante a você.',
    destaque: true,
  },
  {
    titulo: '12. Atualizações, suporte e encerramento',
    texto: 'O app pode mudar, ganhar ou perder funções por atualizações no Google Play. Não há garantia de que funcione sem interrupções ou em todos os aparelhos. A Lematec pode encerrar a distribuição do app; nesse caso, enquanto o app estiver instalado, você pode salvar o relatório em PDF e, se comprou o app, exportar um backup. O suporte é por e-mail, no endereço do item Contato.',
  },
  {
    titulo: '13. Mudanças nestes Termos',
    texto: 'Se os Termos mudarem, a nova versão aparece no app e no site, com a data, e vale dali em diante, sem retirar direitos que você já tenha. Se não concordar, você pode parar de usar e desinstalar o app.',
  },
  {
    titulo: '14. Lei e foro',
    texto: 'Valem as leis brasileiras. Fica eleito o foro de João Pessoa, Paraíba, mas o consumidor pode propor a ação na cidade onde mora. Antes, escreva para a Lematec: muitos problemas se resolvem por e-mail. Se uma parte destes Termos for considerada inválida, o restante continua valendo.',
  },
  {
    titulo: '15. Contato',
    texto: 'Lematec LTDA, CNPJ 54.440.545/0001-48, Avenida Guarabira, 932, CXPST 215, Manaíra, João Pessoa – PB, CEP 58038-142, Brasil. E-mail: lematec.sistemas@gmail.com.',
  },
];

export default function CanetaTermos() {
  return (
    <CanetaDocumento
      titulo="Termos de Uso do Caneta em Dia"
      atualizacao="Última atualização: 30 de dezembro de 2026. Versão 1.5."
      intro="Estes Termos valem para o uso do aplicativo Caneta em Dia, da Lematec LTDA. Leia antes de usar. Os itens em destaque dizem o que o app não faz e o que fica por sua conta. Ao tocar em Começar ou usar o app, você concorda com estes Termos. Se não concordar, não use o app."
      itens={ITENS}
    />
  );
}
