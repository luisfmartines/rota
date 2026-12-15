export type Recurso = {
  titulo: string
  tipo: 'doc' | 'video' | 'curso' | 'artigo' | 'repo' | 'livro'
  url?: string               // obrigatório quando status = 'disponivel'
  gratuito: boolean
  status: 'disponivel' | 'planejado'
}

export type Topico = {
  id: string                 // único dentro da trilha, ex.: 'react-estado'
  titulo: string
  resumo: string             // 2 a 4 frases, como na referência
  ferramentas?: string[]     // ex.: ['useState', 'useReducer', 'React DevTools']
  recursos?: Recurso[]
}

export type Fase = {
  id: string
  numero: number             // 1, 2, 3… (exibido como 01, 02…)
  titulo: string
  descricao: string          // 1 frase
  topicos: Topico[]
  projeto: { titulo: string; descricao: string }
}

export type Trilha = {
  id: string                 // vira a URL: /roadmaps/fullstack-remoto
  titulo: string
  descricao: string
  fases: Fase[]
}

export type AulaMeta = {     // cabeçalho do .mdx
  titulo: string
  trilha: string
  topico: string
  ordem: number
  resumo: string
  duracaoMin?: number
  publicada: boolean
  atualizadaEm: string       // AAAA-MM-DD
}
