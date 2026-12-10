import { profile } from '../data/content'

/** Mensagens iniciais contextualizadas para cada ponto de contato da página. */
export const waMessages = {
  agendar: 'Olá, Felipe! Vim pelo seu site e gostaria de agendar uma consulta.',
  presencial: 'Olá, Felipe! Gostaria de agendar uma consulta presencial. Quais horários estão disponíveis?',
  online: 'Olá, Felipe! Gostaria de saber como funciona a consulta online e os horários disponíveis.',
  pagamento: 'Olá, Felipe! Quais formas de pagamento você aceita?',
  valores: 'Olá, Felipe! Gostaria de saber os valores da consulta e dos planos de acompanhamento e os horários disponíveis.',
  duvida: 'Olá, Felipe! Vim pelo seu site e tenho uma dúvida sobre o acompanhamento nutricional.',
  plano: (name: string) =>
    `Olá, Felipe! Tenho interesse na opção "${name}". Pode me explicar o que está incluso e a disponibilidade?`,
}

export function waLink(message: string = waMessages.agendar) {
  return `https://wa.me/${profile.whatsappNumber}?text=${encodeURIComponent(message)}`
}
