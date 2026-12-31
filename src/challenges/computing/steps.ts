import { CleanupChallenge } from './CleanupChallenge'
import { ExtensionsChallenge } from './ExtensionsChallenge'
import { FilesChallenge } from './FilesChallenge'
import { PasswordChallenge } from './PasswordChallenge'
import { ScamChallenge } from './ScamChallenge'
import type { Challenge } from '../types'

export const computing: Challenge[] = [
  {
    id: 'informatica-1',
    intro: {
      title: 'Arquivos e pastas',
      text: 'Tudo o que você salva no computador é um arquivo: uma foto, uma música, um trabalho da escola. A pasta é como uma gaveta: guarda juntos os arquivos do mesmo tipo.',
    },
    icon: 'folder',
    solved: 'Tudo no lugar!',
    title: 'Cada um na sua pasta',
    command: 'Leve cada arquivo para a pasta certa.',
    hint: 'O desenho do arquivo combina com o desenho da pasta.',
    explanation: 'Pasta serve para achar rápido depois. E cada tipo de arquivo abre em um programa diferente.',
    Component: FilesChallenge,
  },
  {
    id: 'informatica-2',
    intro: {
      title: 'O final do nome',
      text: 'Todo arquivo termina com um ponto e algumas letras, como .jpg ou .mp3. Esse final se chama extensão. É por ele que o computador sabe com qual programa abrir.',
    },
    icon: 'file-image',
    solved: 'Disfarce descoberto!',
    title: 'O fim do nome',
    command: 'Encaixe em cada arquivo o final que falta.',
    hint: '.jpg é foto, .mp3 é música, .pdf é texto e .mp4 é vídeo. O que termina em .exe é programa.',
    explanation: 'O final do nome diz o que o arquivo é. Só vale o último: foto.jpg.exe é um programa fingindo ser foto.',
    Component: ExtensionsChallenge,
  },
  {
    id: 'informatica-3',
    intro: {
      title: 'Como descobrem uma senha',
      text: 'Quem quer roubar uma senha usa um programa que testa uma atrás da outra, bem rápido. Ele começa pelas mais comuns, como 123456. As longas e misturadas demoram muito mais.',
    },
    icon: 'key',
    solved: 'O cadeado aguentou!',
    title: 'Senha forte',
    command: 'Monte uma senha que o cadeado aguente por séculos.',
    hint: 'Tire o 123456. Junte duas palavras, um número e um símbolo.',
    explanation: 'Senha longa e misturada dá trabalho demais para adivinhar. As mais usadas são testadas primeiro.',
    Component: PasswordChallenge,
  },
  {
    id: 'informatica-4',
    intro: {
      title: 'O que é um golpe',
      text: 'Golpe é uma mensagem feita para enganar você e pegar sua senha ou seu dinheiro. Ela finge que vem de uma empresa ou de um conhecido, mas quase sempre deixa pistas.',
    },
    icon: 'envelope',
    solved: 'Golpe desmontado!',
    title: 'Mensagem estranha',
    command: 'Isto é um golpe: toque no que parece suspeito.',
    hint: 'Procure pressa, prêmio, link, pedido de senha e quem mandou.',
    explanation: 'Pressa, prêmio e pedido de senha são sinais de golpe. Na dúvida, não toque no link e mostre a um adulto.',
    Component: ScamChallenge,
  },
  {
    id: 'informatica-5',
    intro: {
      title: 'Agora tudo junto',
      text: 'Este computador tem três problemas: um anexo perigoso, arquivos espalhados e uma senha fraca. Anexo é um arquivo que chega junto com um e-mail. Você escolhe por onde começar.',
    },
    icon: 'desktop',
    solved: 'Computador salvo!',
    title: 'Salve o computador',
    command: 'Jogue fora o anexo perigoso, guarde os arquivos e troque a senha fraca.',
    hint: 'Abra o E-mail e a Senha na barra de baixo. O anexo perigoso termina em .exe.',
    explanation: 'Você limpou um computador inteiro: anexo perigoso fora, arquivos no lugar e senha forte.',
    Component: CleanupChallenge,
  },
]
