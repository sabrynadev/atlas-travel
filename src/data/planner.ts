import { destinations } from './travel'

export const questions = [
  { title: 'Qual experiência você procura?', options: ['Praia e descanso', 'Natureza e aventura', 'Cultura e história', 'Luxo e exclusividade'], label: 'Experiência' },
  { title: 'Com quem você pretende viajar?', options: ['Sozinho', 'Casal', 'Família', 'Amigos'], label: 'Companhia' },
  { title: 'Quando deseja viajar?', options: ['Nos próximos três meses', 'Entre três e seis meses', 'Entre seis e doze meses', 'Ainda estou planejando'], label: 'Prazo' },
  { title: 'Qual é o orçamento estimado por pessoa?', options: ['Até R$ 5.000', 'De R$ 5.000 a R$ 10.000', 'De R$ 10.000 a R$ 20.000', 'Acima de R$ 20.000', 'Ainda não defini'], label: 'Orçamento' },
]

const affinity: Record<string, number[][]> = {
  italia: [[2, 1, 6, 3], [2, 3, 3, 2], [2, 3, 1, 1], [2, 3, 3, 1, 2]],
  japao: [[0, 2, 8, 2], [3, 1, 2, 3], [0, 1, 3, 1], [0, 1, 3, 3, 1]],
  maldivas: [[8, 0, 0, 8], [0, 4, 2, 1], [1, 2, 3, 1], [0, 0, 1, 4, 1]],
  islandia: [[0, 8, 1, 2], [2, 1, 1, 4], [1, 2, 3, 1], [0, 1, 3, 3, 1]],
  suica: [[0, 6, 2, 6], [2, 2, 4, 1], [1, 2, 2, 1], [0, 1, 2, 4, 1]],
  grecia: [[6, 1, 4, 3], [1, 3, 2, 3], [2, 3, 1, 1], [2, 3, 2, 1, 2]],
}

export function suggestDestinations(answers: number[]) {
  return destinations
    .map((destination) => ({
      destination,
      score: answers.reduce((total, answer, index) =>
        total + affinity[destination.id][index][answer] * (index === 0 ? 2 : 1), 0),
    }))
    .sort((first, second) => second.score - first.score)
    .slice(0, 2)
    .map(({ destination }) => destination)
}
