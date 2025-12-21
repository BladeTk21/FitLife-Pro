import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Tipos
export interface Receita {
  id: string;
  nome: string;
  descricao: string;
  modo_preparo: string[];
  ingredientes: {
    ingredientes: Array<{
      item: string;
      quantidade: string;
    }>;
  };
  calorias: number;
  proteinas: number;
  carboidratos: number;
  gorduras: number;
  tempo_preparo: number;
  porcoes: number;
  categoria: string;
  imagem_url: string;
  created_at: string;
}

export interface Treino {
  id: string;
  nome: string;
  descricao: string;
  nivel: string;
  duracao: number;
  categoria: string;
  imagem_url: string;
  created_at: string;
}

export interface Exercicio {
  id: string;
  treino_id: string;
  nome: string;
  descricao: string;
  repeticoes: number;
  series: number;
  descanso: number;
  imagem_url: string;
  ordem: number;
  created_at: string;
}
