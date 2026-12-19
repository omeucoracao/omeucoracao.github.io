// Configuração da app. O chat de inteligência artificial está preparado, mas DESLIGADO.
// Para o ligar, a entidade responsável precisa de um servidor próprio que fale com o serviço de IA.
// NUNCA colocar aqui chaves de acesso: este ficheiro é público.
const CONFIG = {
  chat: {
    ativo: false,        // true para mostrar o separador "Assistente"
    url: "",             // endereço https do servidor intermédio (não o do serviço de IA)
    entidade: "",        // nome da entidade responsável pelos dados do chat
    politicaUrl: ""      // política de privacidade dessa entidade
  }
};
