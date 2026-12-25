import { CanetaDocumento } from '@/components/caneta/CanetaLayout';

// Mesmo texto do app (strings privacy_* do projeto AppCanetas).
// Ao mudar aqui, mudar também no app, com nova data e versão.
const ITENS = [
  {
    titulo: '1. Responsável',
    texto: 'Lematec LTDA, CNPJ 54.440.545/0001-48, Avenida Guarabira, 932, CXPST 215, Manaíra, João Pessoa – PB, CEP 58038-142, Brasil. Contato de privacidade: lematec.sistemas@gmail.com. Esta política segue a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018) e as políticas do Google Play.',
  },
  {
    titulo: '2. Dados que você registra',
    texto: 'Medicamento, dose da receita, dias, horários e locais de aplicação, observações, validade da receita, plano e consultas, caneta em uso, peso, meta, medidas, sintomas, água, proteína, gastos e fotos de progresso. Parte são dados de saúde. Você decide o que registrar, e o app usa esses dados só para mostrar seu histórico, seus gráficos, o relatório e os lembretes.',
  },
  {
    titulo: '3. Onde os dados ficam',
    texto: 'Na área interna do app, no seu celular, que outros aplicativos não acessam. A Lematec não recebe, não acessa e não guarda cópia. O app não pede a permissão de internet e não participa do backup automático do Android.',
  },
  {
    titulo: '4. Permissões',
    texto: 'Notificações: mostrar os lembretes. Alarmes e lembretes: avisar no horário certo. Iniciar com o celular: refazer os lembretes depois de reiniciar. Você pode negar ou retirar as permissões de notificações e de alarmes nos ajustes do Android. As fotos são escolhidas no seletor do Android, e o app só recebe a foto que você escolher.',
  },
  {
    titulo: '5. Compartilhamento',
    texto: 'Não há compartilhamento, venda nem uso para publicidade. O relatório em PDF e o arquivo de dados só são criados quando você pede, no lugar que você escolher. Se você enviar esses arquivos a alguém ou guardá-los em uma nuvem, vale a política do serviço que você usar.',
  },
  {
    titulo: '6. Links externos',
    texto: 'Os botões da consulta da Anvisa e do site da Lematec abrem o navegador do celular. O app não envia nenhum dado seu a esses sites. A instalação e as atualizações são feitas pelo Google Play, conforme a política do Google.',
  },
  {
    titulo: '7. Guarda e exclusão',
    texto: 'Os dados ficam no celular até você apagar. Você pode excluir um registro, usar Ajustes, Apagar todos os dados, ou desinstalar o app. Os arquivos que você exportou precisam ser apagados por você.',
  },
  {
    titulo: '8. Segurança',
    texto: 'Os dados são protegidos pelo isolamento de aplicativos do Android e pelo bloqueio de tela do celular. O PDF e o arquivo exportado não têm senha: guarde-os em lugar seguro.',
  },
  {
    titulo: '9. Crianças e adolescentes',
    texto: 'O app é destinado a pessoas com 18 anos ou mais e não é direcionado a crianças nem a adolescentes.',
  },
  {
    titulo: '10. Seus direitos',
    texto: 'Você vê, corrige, exporta e apaga seus dados no próprio app. Como a Lematec não recebe esses dados, não tem como consultá-los ou recuperá-los. Para dúvidas sobre privacidade, escreva para lematec.sistemas@gmail.com.',
  },
  {
    titulo: '11. Mudanças nesta política',
    texto: 'Se a política mudar, a nova versão aparece aqui e no site, com a data da atualização.',
  },
];

export default function CanetaPrivacidade() {
  return (
    <CanetaDocumento
      titulo="Política de Privacidade do Caneta em Dia"
      atualizacao="Última atualização: 25 de dezembro de 2026. Versão 1.0."
      intro="O Caneta em Dia é um diário para quem faz tratamento com canetas de GLP-1. Tudo o que você registra fica somente no seu celular. O app não tem cadastro, não tem anúncios, não usa a internet e não envia seus dados à Lematec nem a ninguém."
      itens={ITENS}
    />
  );
}
