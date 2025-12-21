'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Dumbbell, Apple, TrendingUp, Calendar, User, Settings, LogOut, ChevronRight, Play, Clock, Flame, Target, Award, RefreshCw, Menu, X, Video } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'workouts' | 'meals' | 'progress'>('overview');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userProfile');
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Mobile Menu Button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-white p-3 rounded-xl shadow-lg"
      >
        {sidebarOpen ? <X className="w-6 h-6 text-gray-700" /> : <Menu className="w-6 h-6 text-gray-700" />}
      </button>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed left-0 top-0 h-full w-64 bg-white shadow-lg z-40 flex flex-col transition-transform duration-300 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6 border-b">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              FitLife Pro
            </span>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {userProfile?.name?.charAt(0) || 'U'}
            </div>
            <div>
              <div className="font-semibold text-gray-900">{userProfile?.name || 'Usuário'}</div>
              <div className="text-sm text-gray-500">Plano Premium</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <button
            onClick={() => {
              setActiveTab('overview');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span className="font-medium">Visão Geral</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('workouts');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition ${
              activeTab === 'workouts'
                ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Dumbbell className="w-5 h-5" />
            <span className="font-medium">Treinos</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('meals');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition ${
              activeTab === 'meals'
                ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Apple className="w-5 h-5" />
            <span className="font-medium">Alimentação</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('progress');
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition ${
              activeTab === 'progress'
                ? 'bg-gradient-to-r from-orange-500 to-pink-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="font-medium">Progresso</span>
          </button>
        </nav>

        <div className="p-4 border-t">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-gray-100 transition mb-2">
            <Settings className="w-5 h-5" />
            <span className="font-medium">Configurações</span>
          </button>
          
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Sair</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 p-4 sm:p-6 lg:p-8 pt-20 lg:pt-8">
        {activeTab === 'overview' && <OverviewTab userProfile={userProfile} />}
        {activeTab === 'workouts' && <WorkoutsTab />}
        {activeTab === 'meals' && <MealsTab />}
        {activeTab === 'progress' && <ProgressTab />}
      </main>
    </div>
  );
}

function OverviewTab({ userProfile }: { userProfile: any }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
          Olá, {userProfile?.name?.split(' ')[0] || 'Atleta'}! 👋
        </h1>
        <p className="text-gray-600">Vamos continuar sua jornada de transformação</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-green-600">+12%</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">2.450</div>
          <div className="text-xs sm:text-sm text-gray-600">Calorias queimadas hoje</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Dumbbell className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-green-600">+5</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">156</div>
          <div className="text-xs sm:text-sm text-gray-600">Treinos completados</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-pink-100 rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 sm:w-6 sm:h-6 text-pink-600" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-green-600">-2kg</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">68kg</div>
          <div className="text-xs sm:text-sm text-gray-600">Peso atual</div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-green-600">94%</span>
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">47</div>
          <div className="text-xs sm:text-sm text-gray-600">Dias de sequência</div>
        </div>
      </div>

      {/* Today's Workout */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="text-sm opacity-90 mb-2">Treino de Hoje</div>
            <h2 className="text-2xl sm:text-3xl font-bold">Treino de Pernas Intenso</h2>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-3 text-xs sm:text-sm opacity-90">
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                45 minutos
              </span>
              <span className="flex items-center gap-1">
                <Flame className="w-4 h-4" />
                450 kcal
              </span>
              <span>Nível: Intermediário</span>
            </div>
          </div>
          <button className="bg-white text-orange-600 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
            <Play className="w-6 h-6 sm:w-8 sm:h-8 ml-1" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {['Agachamento', 'Leg Press', 'Cadeira Extensora', 'Stiff'].map((exercise, i) => (
            <div key={i} className="bg-white/20 backdrop-blur-sm rounded-xl p-3 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-bold">{i + 1}</div>
              <div className="text-xs sm:text-sm opacity-90">{exercise}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Refeição Sugerida</h3>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-2xl sm:text-3xl">
              🥗
            </div>
            <div className="flex-1">
              <div className="font-bold text-gray-900 mb-1">Salada de Frango Grelhado</div>
              <div className="text-sm text-gray-600">450 kcal • 45g proteína</div>
            </div>
          </div>
          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition">
            Ver Receita Completa
          </button>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Próximos Treinos</h3>
          <div className="space-y-3">
            {[
              { day: 'Amanhã', name: 'Treino de Costas', time: '18:00' },
              { day: 'Quarta', name: 'Treino de Ombros', time: '18:00' },
              { day: 'Quinta', name: 'Treino de Braços', time: '18:00' }
            ].map((workout, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <div>
                  <div className="font-semibold text-gray-900 text-sm sm:text-base">{workout.name}</div>
                  <div className="text-xs sm:text-sm text-gray-600">{workout.day} • {workout.time}</div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkoutsTab() {
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null);

  const workoutCategories = [
    { name: 'Peito', icon: '💪', workouts: 12, color: 'from-red-500 to-orange-500' },
    { name: 'Costas', icon: '🦾', workouts: 15, color: 'from-blue-500 to-cyan-500' },
    { name: 'Pernas', icon: '🦵', workouts: 18, color: 'from-purple-500 to-pink-500' },
    { name: 'Ombros', icon: '💪', workouts: 10, color: 'from-yellow-500 to-orange-500' },
    { name: 'Braços', icon: '💪', workouts: 14, color: 'from-green-500 to-emerald-500' },
    { name: 'Abdômen', icon: '🔥', workouts: 20, color: 'from-pink-500 to-red-500' }
  ];

  const exerciseVideos = [
    { 
      name: 'Supino Reto', 
      sets: '4x12', 
      rest: '60s',
      videoUrl: 'https://www.youtube.com/embed/rT7DgCr-3pg',
      thumbnail: 'https://img.youtube.com/vi/rT7DgCr-3pg/mqdefault.jpg'
    },
    { 
      name: 'Supino Inclinado', 
      sets: '4x10', 
      rest: '60s',
      videoUrl: 'https://www.youtube.com/embed/SrqOu55lrYU',
      thumbnail: 'https://img.youtube.com/vi/SrqOu55lrYU/mqdefault.jpg'
    },
    { 
      name: 'Crucifixo', 
      sets: '3x15', 
      rest: '45s',
      videoUrl: 'https://www.youtube.com/embed/eozdVDA78K0',
      thumbnail: 'https://img.youtube.com/vi/eozdVDA78K0/mqdefault.jpg'
    },
    { 
      name: 'Flexão Diamante', 
      sets: '3x falha', 
      rest: '45s',
      videoUrl: 'https://www.youtube.com/embed/J0DnG1_S92I',
      thumbnail: 'https://img.youtube.com/vi/J0DnG1_S92I/mqdefault.jpg'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Biblioteca de Treinos</h1>
          <p className="text-gray-600">Escolha seu treino e comece agora</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition text-sm sm:text-base">
          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
          Gerar Novo Plano
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {workoutCategories.map((category, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition cursor-pointer group">
            <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-4 group-hover:scale-110 transition-transform`}>
              {category.icon}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4">{category.workouts} variações disponíveis</p>
            <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-pink-600 group-hover:text-white transition text-sm sm:text-base">
              Ver Treinos
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Treino Recomendado para Hoje</h3>
        <div className="space-y-4">
          {exerciseVideos.map((exercise, i) => (
            <div key={i} className="border-2 border-gray-100 rounded-xl overflow-hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 gap-4">
                <div className="flex items-center gap-4 flex-1 w-full sm:w-auto">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{exercise.name}</div>
                    <div className="text-sm text-gray-600">{exercise.sets} • Descanso: {exercise.rest}</div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedWorkout(selectedWorkout === exercise.name ? null : exercise.name)}
                  className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold text-sm sm:text-base whitespace-nowrap"
                >
                  <Video className="w-4 h-4 sm:w-5 sm:h-5" />
                  {selectedWorkout === exercise.name ? 'Fechar Vídeo' : 'Ver Vídeo'}
                </button>
              </div>
              
              {selectedWorkout === exercise.name && (
                <div className="border-t-2 border-gray-100 p-4 bg-gray-50">
                  <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                    <iframe
                      width="100%"
                      height="100%"
                      src={exercise.videoUrl}
                      title={exercise.name}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-xl">
                    <p className="text-sm text-blue-800">
                      <strong>Dica:</strong> Assista ao vídeo completo para aprender a execução correta e evitar lesões. 
                      Mantenha sempre a postura adequada durante o exercício.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MealsTab() {
  const mealCategories = [
    { name: 'Café da Manhã', icon: '🍳', recipes: 45, color: 'from-yellow-500 to-orange-500' },
    { name: 'Almoço', icon: '🍽️', recipes: 78, color: 'from-green-500 to-emerald-500' },
    { name: 'Jantar', icon: '🍲', recipes: 65, color: 'from-blue-500 to-cyan-500' },
    { name: 'Lanches', icon: '🥪', recipes: 52, color: 'from-purple-500 to-pink-500' },
    { name: 'Pré-Treino', icon: '⚡', recipes: 30, color: 'from-orange-500 to-red-500' },
    { name: 'Pós-Treino', icon: '💪', recipes: 38, color: 'from-pink-500 to-red-500' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Receitas Saudáveis</h1>
          <p className="text-gray-600">Mais de 300 receitas deliciosas e nutritivas</p>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 sm:px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition text-sm sm:text-base">
          <RefreshCw className="w-4 h-4 sm:w-5 sm:h-5" />
          Gerar Cardápio Semanal
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {mealCategories.map((category, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition cursor-pointer group">
            <div className={`w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center text-2xl sm:text-3xl mb-4 group-hover:scale-110 transition-transform`}>
              {category.icon}
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4">{category.recipes} receitas disponíveis</p>
            <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold group-hover:bg-gradient-to-r group-hover:from-green-500 group-hover:to-emerald-600 group-hover:text-white transition text-sm sm:text-base">
              Ver Receitas
            </button>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Cardápio de Hoje</h3>
        <div className="space-y-4">
          {[
            { meal: 'Café da Manhã', name: 'Omelete com Aveia', cals: '380 kcal', protein: '28g proteína', time: '07:00' },
            { meal: 'Lanche', name: 'Iogurte com Frutas', cals: '180 kcal', protein: '15g proteína', time: '10:00' },
            { meal: 'Almoço', name: 'Frango Grelhado com Batata Doce', cals: '520 kcal', protein: '45g proteína', time: '12:30' },
            { meal: 'Lanche', name: 'Shake de Whey', cals: '150 kcal', protein: '25g proteína', time: '16:00' },
            { meal: 'Jantar', name: 'Salmão com Legumes', cals: '450 kcal', protein: '38g proteína', time: '19:30' }
          ].map((meal, i) => (
            <div key={i} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-xl gap-4">
              <div className="flex items-center gap-4 flex-1">
                <div className="text-center flex-shrink-0">
                  <div className="text-sm text-gray-600 mb-1">{meal.time}</div>
                  <div className="text-xs font-semibold text-orange-600">{meal.meal}</div>
                </div>
                <div className="w-px h-12 bg-gray-300 hidden sm:block" />
                <div>
                  <div className="font-semibold text-gray-900">{meal.name}</div>
                  <div className="text-sm text-gray-600">{meal.cals} • {meal.protein}</div>
                </div>
              </div>
              <button className="text-green-600 hover:text-green-700 font-semibold text-sm sm:text-base">
                Ver Receita
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProgressTab() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">Seu Progresso</h1>
        <p className="text-gray-600">Acompanhe sua evolução ao longo do tempo</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Evolução de Peso</h3>
          <div className="h-48 sm:h-64 flex items-end justify-between gap-2">
            {[68, 67.5, 67, 66.8, 66.5, 66.2, 66].map((weight, i) => (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div 
                  className="w-full bg-gradient-to-t from-orange-500 to-pink-600 rounded-t-lg"
                  style={{ height: `${(weight / 70) * 100}%` }}
                />
                <div className="text-xs text-gray-600 mt-2">S{i + 1}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-center">
            <div className="text-2xl sm:text-3xl font-bold text-gray-900">-2kg</div>
            <div className="text-sm text-gray-600">Últimas 7 semanas</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-6 shadow-lg">
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Estatísticas do Mês</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Treinos Completados</span>
                <span className="font-semibold text-gray-900">23/24</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-orange-500 to-pink-600" style={{ width: '96%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Meta de Calorias</span>
                <span className="font-semibold text-gray-900">1850/2000</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-green-500 to-emerald-600" style={{ width: '92.5%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Meta de Proteína</span>
                <span className="font-semibold text-gray-900">145/150g</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-600" style={{ width: '97%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Hidratação Diária</span>
                <span className="font-semibold text-gray-900">2.8/3L</span>
              </div>
              <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600" style={{ width: '93%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-500 to-pink-600 rounded-2xl p-6 sm:p-8 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h3 className="text-xl sm:text-2xl font-bold mb-2">Parabéns! 🎉</h3>
            <p className="text-base sm:text-lg opacity-90">Você está 94% mais perto do seu objetivo!</p>
            <p className="text-sm opacity-75 mt-2">Continue assim e você alcançará sua meta em aproximadamente 4 semanas</p>
          </div>
          <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center flex-shrink-0">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold">94%</div>
              <div className="text-xs sm:text-sm opacity-90">Completo</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
