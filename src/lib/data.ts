// Mock data for Health & Fitness App

import { DietPlan, WorkoutPlan, Recipe, Goal, FitnessLevel, DietType } from './types';

export const dietPlans: DietPlan[] = [
  {
    id: 'weight-loss-balanced',
    name: 'Plano de Emagrecimento Balanceado',
    goal: 'weight-loss',
    dietType: 'balanced',
    dailyCalories: 1800,
    meals: [
      {
        id: 'm1',
        name: 'Café da Manhã Energético',
        calories: 400,
        protein: 20,
        carbs: 45,
        fats: 12,
        time: '07:00',
        description: 'Aveia com frutas, iogurte grego e mel'
      },
      {
        id: 'm2',
        name: 'Lanche da Manhã',
        calories: 150,
        protein: 8,
        carbs: 15,
        fats: 5,
        time: '10:00',
        description: 'Mix de castanhas e uma fruta'
      },
      {
        id: 'm3',
        name: 'Almoço Completo',
        calories: 600,
        protein: 35,
        carbs: 60,
        fats: 15,
        time: '12:30',
        description: 'Frango grelhado, arroz integral, feijão e salada'
      },
      {
        id: 'm4',
        name: 'Lanche da Tarde',
        calories: 200,
        protein: 12,
        carbs: 20,
        fats: 6,
        time: '16:00',
        description: 'Vitamina de banana com whey protein'
      },
      {
        id: 'm5',
        name: 'Jantar Leve',
        calories: 450,
        protein: 30,
        carbs: 35,
        fats: 12,
        time: '19:00',
        description: 'Peixe assado com batata doce e legumes'
      }
    ]
  },
  {
    id: 'muscle-gain-high-protein',
    name: 'Plano de Ganho de Massa Muscular',
    goal: 'muscle-gain',
    dietType: 'high-protein',
    dailyCalories: 2800,
    meals: [
      {
        id: 'm6',
        name: 'Café da Manhã Proteico',
        calories: 600,
        protein: 40,
        carbs: 60,
        fats: 18,
        time: '07:00',
        description: 'Ovos mexidos, pão integral, abacate e suco'
      },
      {
        id: 'm7',
        name: 'Lanche Pré-Treino',
        calories: 350,
        protein: 25,
        carbs: 40,
        fats: 8,
        time: '10:00',
        description: 'Batata doce com frango desfiado'
      },
      {
        id: 'm8',
        name: 'Almoço Reforçado',
        calories: 800,
        protein: 50,
        carbs: 80,
        fats: 20,
        time: '13:00',
        description: 'Carne vermelha magra, arroz, feijão, salada e legumes'
      },
      {
        id: 'm9',
        name: 'Lanche Pós-Treino',
        calories: 400,
        protein: 35,
        carbs: 45,
        fats: 8,
        time: '17:00',
        description: 'Shake de whey com banana e aveia'
      },
      {
        id: 'm10',
        name: 'Jantar Completo',
        calories: 650,
        protein: 45,
        carbs: 55,
        fats: 18,
        time: '20:00',
        description: 'Salmão grelhado, quinoa e vegetais'
      }
    ]
  }
];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: 'beginner-full-body',
    name: 'Treino Full Body para Iniciantes',
    level: 'beginner',
    duration: '45 min',
    restBetweenSets: '60-90 segundos',
    exercises: [
      {
        id: 'e1',
        name: 'Agachamento Livre',
        sets: 3,
        reps: '12-15',
        description: 'Pés na largura dos ombros, desça até 90 graus',
        difficulty: 'beginner'
      },
      {
        id: 'e2',
        name: 'Flexão de Braço',
        sets: 3,
        reps: '8-12',
        description: 'Pode fazer com joelhos apoiados se necessário',
        difficulty: 'beginner'
      },
      {
        id: 'e3',
        name: 'Remada com Halteres',
        sets: 3,
        reps: '12-15',
        description: 'Costas retas, puxe os cotovelos para trás',
        difficulty: 'beginner'
      },
      {
        id: 'e4',
        name: 'Prancha Isométrica',
        sets: 3,
        reps: '30-45 seg',
        description: 'Mantenha o corpo alinhado, abdômen contraído',
        difficulty: 'beginner'
      },
      {
        id: 'e5',
        name: 'Afundo Alternado',
        sets: 3,
        reps: '10 cada perna',
        description: 'Dê um passo à frente e desça até 90 graus',
        difficulty: 'beginner'
      }
    ]
  },
  {
    id: 'intermediate-upper-body',
    name: 'Treino de Membros Superiores',
    level: 'intermediate',
    duration: '60 min',
    restBetweenSets: '45-60 segundos',
    exercises: [
      {
        id: 'e6',
        name: 'Supino com Halteres',
        sets: 4,
        reps: '10-12',
        description: 'Desça até o peito, empurre com força',
        difficulty: 'intermediate'
      },
      {
        id: 'e7',
        name: 'Desenvolvimento com Halteres',
        sets: 4,
        reps: '10-12',
        description: 'Empurre os halteres acima da cabeça',
        difficulty: 'intermediate'
      },
      {
        id: 'e8',
        name: 'Rosca Direta',
        sets: 3,
        reps: '12-15',
        description: 'Cotovelos fixos, contraia o bíceps no topo',
        difficulty: 'intermediate'
      },
      {
        id: 'e9',
        name: 'Tríceps Testa',
        sets: 3,
        reps: '12-15',
        description: 'Cotovelos apontando para cima, desça controlado',
        difficulty: 'intermediate'
      },
      {
        id: 'e10',
        name: 'Pullover com Halter',
        sets: 3,
        reps: '12-15',
        description: 'Expanda o peito, desça o halter atrás da cabeça',
        difficulty: 'intermediate'
      }
    ]
  },
  {
    id: 'advanced-hiit',
    name: 'HIIT Avançado - Queima Máxima',
    level: 'advanced',
    duration: '30 min',
    restBetweenSets: '20-30 segundos',
    exercises: [
      {
        id: 'e11',
        name: 'Burpees',
        sets: 4,
        reps: '15-20',
        description: 'Movimento completo: agachamento, prancha, pulo',
        difficulty: 'advanced'
      },
      {
        id: 'e12',
        name: 'Mountain Climbers',
        sets: 4,
        reps: '30 seg',
        description: 'Alterne as pernas rapidamente em posição de prancha',
        difficulty: 'advanced'
      },
      {
        id: 'e13',
        name: 'Jump Squats',
        sets: 4,
        reps: '15-20',
        description: 'Agachamento explosivo com salto',
        difficulty: 'advanced'
      },
      {
        id: 'e14',
        name: 'Box Jumps',
        sets: 4,
        reps: '12-15',
        description: 'Salte sobre uma caixa ou banco estável',
        difficulty: 'advanced'
      },
      {
        id: 'e15',
        name: 'Sprint no Lugar',
        sets: 4,
        reps: '45 seg',
        description: 'Corra no lugar com máxima intensidade',
        difficulty: 'advanced'
      }
    ]
  }
];

export const recipes: Recipe[] = [
  {
    id: 'r1',
    name: 'Bowl de Açaí Proteico',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400&h=300&fit=crop',
    prepTime: '10 min',
    cookTime: '0 min',
    servings: 1,
    calories: 450,
    protein: 25,
    ingredients: [
      '200g de polpa de açaí',
      '1 scoop de whey protein',
      '1 banana congelada',
      '100ml de leite de amêndoas',
      'Granola para cobertura',
      'Frutas frescas (morango, banana)',
      'Mel a gosto'
    ],
    instructions: [
      'Bata no liquidificador o açaí, whey, banana e leite até ficar cremoso',
      'Despeje em uma tigela',
      'Adicione granola, frutas frescas e mel por cima',
      'Sirva imediatamente'
    ],
    tags: ['café da manhã', 'pós-treino', 'proteico']
  },
  {
    id: 'r2',
    name: 'Frango Grelhado com Legumes',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=400&h=300&fit=crop',
    prepTime: '15 min',
    cookTime: '25 min',
    servings: 2,
    calories: 380,
    protein: 42,
    ingredients: [
      '2 filés de frango',
      '1 abobrinha',
      '1 berinjela',
      '1 pimentão vermelho',
      '2 colheres de azeite',
      'Temperos: alho, sal, pimenta, ervas',
      'Suco de 1 limão'
    ],
    instructions: [
      'Tempere o frango com alho, sal, pimenta e limão',
      'Deixe marinar por 10 minutos',
      'Corte os legumes em fatias grossas',
      'Grelhe o frango por 6-8 minutos de cada lado',
      'Grelhe os legumes com azeite até ficarem macios',
      'Sirva quente com ervas frescas'
    ],
    tags: ['almoço', 'jantar', 'low-carb', 'proteico']
  },
  {
    id: 'r3',
    name: 'Panqueca de Aveia e Banana',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=300&fit=crop',
    prepTime: '5 min',
    cookTime: '10 min',
    servings: 2,
    calories: 320,
    protein: 18,
    ingredients: [
      '2 bananas maduras',
      '4 ovos',
      '4 colheres de aveia em flocos',
      '1 colher de chá de canela',
      'Mel para servir',
      'Frutas vermelhas para decorar'
    ],
    instructions: [
      'Amasse as bananas em uma tigela',
      'Adicione os ovos, aveia e canela',
      'Misture bem até formar uma massa homogênea',
      'Aqueça uma frigideira antiaderente',
      'Despeje porções da massa e cozinhe 2-3 min de cada lado',
      'Sirva com mel e frutas vermelhas'
    ],
    tags: ['café da manhã', 'saudável', 'fácil']
  },
  {
    id: 'r4',
    name: 'Salmão ao Forno com Batata Doce',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
    prepTime: '10 min',
    cookTime: '30 min',
    servings: 2,
    calories: 520,
    protein: 38,
    ingredients: [
      '2 filés de salmão',
      '2 batatas doces médias',
      '2 colheres de azeite',
      'Alho em pó, sal, pimenta',
      'Limão',
      'Ervas frescas (tomilho, alecrim)'
    ],
    instructions: [
      'Pré-aqueça o forno a 200°C',
      'Corte as batatas doces em cubos e tempere com azeite e especiarias',
      'Asse as batatas por 20 minutos',
      'Tempere o salmão com sal, pimenta, alho e limão',
      'Adicione o salmão à assadeira e asse por mais 12-15 minutos',
      'Finalize com ervas frescas e sirva'
    ],
    tags: ['jantar', 'ômega-3', 'proteico', 'saudável']
  },
  {
    id: 'r5',
    name: 'Smoothie Verde Detox',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop',
    prepTime: '5 min',
    cookTime: '0 min',
    servings: 1,
    calories: 180,
    protein: 8,
    ingredients: [
      '1 xícara de espinafre',
      '1/2 abacate',
      '1 banana',
      '200ml de água de coco',
      '1 colher de sopa de chia',
      'Suco de 1/2 limão',
      'Gengibre a gosto'
    ],
    instructions: [
      'Coloque todos os ingredientes no liquidificador',
      'Bata até ficar completamente homogêneo',
      'Adicione gelo se preferir mais gelado',
      'Sirva imediatamente'
    ],
    tags: ['detox', 'lanche', 'vegano', 'saudável']
  },
  {
    id: 'r6',
    name: 'Wrap de Frango com Hummus',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=400&h=300&fit=crop',
    prepTime: '15 min',
    cookTime: '10 min',
    servings: 2,
    calories: 420,
    protein: 32,
    ingredients: [
      '2 tortillas integrais',
      '200g de peito de frango',
      '4 colheres de hummus',
      'Alface, tomate, pepino',
      'Cenoura ralada',
      'Temperos: cominho, páprica, alho'
    ],
    instructions: [
      'Tempere e grelhe o frango até cozinhar completamente',
      'Corte o frango em tiras',
      'Aqueça levemente as tortillas',
      'Espalhe hummus sobre cada tortilla',
      'Adicione o frango e os vegetais',
      'Enrole firmemente e corte ao meio'
    ],
    tags: ['almoço', 'prático', 'proteico']
  }
];

export const getDietPlanByGoalAndType = (goal: Goal, dietType: DietType): DietPlan | undefined => {
  return dietPlans.find(plan => plan.goal === goal && plan.dietType === dietType) || dietPlans[0];
};

export const getWorkoutPlanByLevel = (level: FitnessLevel): WorkoutPlan | undefined => {
  return workoutPlans.find(plan => plan.level === level) || workoutPlans[0];
};

export const getRecipesByTags = (tags: string[]): Recipe[] => {
  if (tags.length === 0) return recipes;
  return recipes.filter(recipe => 
    recipe.tags.some(tag => tags.includes(tag))
  );
};
