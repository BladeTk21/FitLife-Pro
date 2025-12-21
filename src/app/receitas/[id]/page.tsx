'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Clock, Users, Flame, ChefHat, CheckCircle } from 'lucide-react';
import { supabase, Recipe, Ingredient } from '@/lib/supabase';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function ReceitaDetalhePage() {
  const params = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      loadRecipe(params.id as string);
    }
  }, [params.id]);

  const loadRecipe = async (id: string) => {
    try {
      const { data, error } = await supabase
        .from('recipes')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      setRecipe(data);
    } catch (error) {
      console.error('Erro ao carregar receita:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Carregando receita...</p>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <ChefHat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg mb-4">Receita não encontrada</p>
          <Link href="/receitas" className="text-orange-600 hover:underline">
            Voltar para receitas
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/receitas" className="flex items-center gap-2 text-gray-700 hover:text-orange-600 transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="font-semibold">Voltar para Receitas</span>
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Image */}
        <div className="relative h-96 rounded-3xl overflow-hidden mb-8 shadow-2xl">
          <img
            src={recipe.image_url}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                {recipe.category}
              </span>
              <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold">
                {recipe.difficulty}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">{recipe.name}</h1>
            <p className="text-lg opacity-90">{recipe.description}</p>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Clock className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{recipe.prep_time}</div>
            <div className="text-sm text-gray-600">Preparo (min)</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <ChefHat className="w-8 h-8 text-pink-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{recipe.cook_time}</div>
            <div className="text-sm text-gray-600">Cozimento (min)</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{recipe.servings}</div>
            <div className="text-sm text-gray-600">Porções</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Flame className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <div className="text-2xl font-bold text-gray-900">{recipe.calories}</div>
            <div className="text-sm text-gray-600">Calorias</div>
          </div>
        </div>

        {/* Nutrition Info */}
        <div className="bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Informações Nutricionais (por porção)</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold">{recipe.protein}g</div>
              <div className="text-sm opacity-90">Proteína</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{recipe.carbs}g</div>
              <div className="text-sm opacity-90">Carboidratos</div>
            </div>
            <div>
              <div className="text-3xl font-bold">{recipe.fat}g</div>
              <div className="text-sm opacity-90">Gorduras</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Ingredients */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-orange-600" />
              Ingredientes
            </h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient: Ingredient, index: number) => (
                <li key={index} className="flex items-start gap-3 p-3 rounded-xl hover:bg-orange-50 transition">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-gray-900">{ingredient.quantity}</span>
                    {ingredient.unit && <span className="text-gray-600"> {ingredient.unit}</span>}
                    <span className="text-gray-700"> de {ingredient.name}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Instructions */}
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Modo de Preparo</h2>
            <ol className="space-y-4">
              {recipe.instructions.map((instruction: string, index: number) => (
                <li key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed pt-1">{instruction}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Tags */}
        {recipe.tags && recipe.tags.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="font-bold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {recipe.tags.map((tag: string, index: number) => (
                <span
                  key={index}
                  className="bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
