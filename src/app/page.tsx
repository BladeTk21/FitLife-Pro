'use client';

import { useState } from 'react';
import { ArrowRight, Dumbbell, Apple, Brain, TrendingUp, Check, Sparkles, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  const [showQuiz, setShowQuiz] = useState(false);

  if (showQuiz) {
    return <OnboardingQuiz />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              BioNexus
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Recursos</a>
            <a href="#comparison" className="hover:text-cyan-400 transition-colors">Comparação</a>
            <a href="/seja-parceiro" className="hover:text-cyan-400 transition-colors">Seja Parceiro</a>
            <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
              Entrar
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-cyan-400">O App Fitness Mais Completo do Brasil</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Seu Corpo, Sua Mente,
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Uma Única Plataforma
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Treino adaptativo, nutrição inteligente, recuperação biohacking e acompanhamento profissional. 
            Tudo em um só lugar.
          </p>

          <Button 
            onClick={() => setShowQuiz(true)}
            size="lg" 
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-8 py-6 text-lg rounded-xl shadow-2xl shadow-cyan-500/50 transition-all hover:scale-105"
          >
            Começar Agora - É Grátis
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>

          <p className="text-sm text-gray-500 mt-4">
            ✨ Quiz personalizado de 10 etapas • Relatório preditivo de 90 dias
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl font-bold text-center mb-4">
            Tudo que Você Precisa em{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Um Só App
            </span>
          </h2>
          <p className="text-center text-gray-400 mb-12">
            Pare de pagar por vários apps. BioNexus é a solução completa.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature Card 1 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl flex items-center justify-center mb-4">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Treino Adaptativo</h3>
              <p className="text-gray-400 text-sm">
                IA que aprende com você ou prescrição de Personal Trainer certificado. Você escolhe.
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Apple className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Nutrição Inteligente</h3>
              <p className="text-gray-400 text-sm">
                Tire foto do prato e receba análise completa de macros e micros via IA.
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Biohacking & Recuperação</h3>
              <p className="text-gray-400 text-sm">
                Rastreamento de sono, ondas binaurais, meditações guiadas e sons da natureza.
              </p>
            </div>

            {/* Feature Card 4 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/20 rounded-2xl p-6 hover:border-cyan-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Profissionais Certificados</h3>
              <p className="text-gray-400 text-sm">
                Conecte-se com Personal Trainers e Nutricionistas verificados (CREF/CRN).
              </p>
            </div>

            {/* Feature Card 5 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-purple-500/20 rounded-2xl p-6 hover:border-purple-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Relatórios Preditivos</h3>
              <p className="text-gray-400 text-sm">
                Projeção de resultados em 90 dias baseada em ciência e seus dados.
              </p>
            </div>

            {/* Feature Card 6 */}
            <div className="bg-gradient-to-br from-gray-900 to-black border border-pink-500/20 rounded-2xl p-6 hover:border-pink-500/50 transition-all hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Gamificação & Metas</h3>
              <p className="text-gray-400 text-sm">
                Conquistas, streaks, desafios e comunidade para manter você motivado.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="comparison" className="py-20 px-4 bg-black">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl font-bold text-center mb-4">
            Por Que Pagar por{' '}
            <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
              Vários Apps
            </span>
            ?
          </h2>
          <p className="text-center text-gray-400 mb-12">
            Compare o valor real: BioNexus vs. Concorrentes
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Competitors */}
            <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-red-500/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-red-400">Outros Apps</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-400 text-sm">✗</span>
                  </div>
                  <div>
                    <p className="font-semibold">App de Treino: R$ 49,90/mês</p>
                    <p className="text-sm text-gray-400">Apenas exercícios genéricos</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-400 text-sm">✗</span>
                  </div>
                  <div>
                    <p className="font-semibold">App de Nutrição: R$ 39,90/mês</p>
                    <p className="text-sm text-gray-400">Sem análise por foto</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-400 text-sm">✗</span>
                  </div>
                  <div>
                    <p className="font-semibold">App de Meditação: R$ 29,90/mês</p>
                    <p className="text-sm text-gray-400">Limitado a meditações</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-red-400 text-sm">✗</span>
                  </div>
                  <div>
                    <p className="font-semibold">Personal Online: R$ 200+/mês</p>
                    <p className="text-sm text-gray-400">Sem integração com apps</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-red-500/30">
                <p className="text-3xl font-bold text-red-400">R$ 319,70/mês</p>
                <p className="text-sm text-gray-400">Múltiplos apps desconectados</p>
              </div>
            </div>

            {/* BioNexus */}
            <div className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border-2 border-cyan-500/50 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                MELHOR CUSTO-BENEFÍCIO
              </div>
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                BioNexus All-in-One
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Treino Adaptativo com IA</p>
                    <p className="text-sm text-gray-400">+ Personal Trainer opcional</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Nutrição com Visão IA</p>
                    <p className="text-sm text-gray-400">Análise por foto do prato</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Biohacking Completo</p>
                    <p className="text-sm text-gray-400">Sono, binaurais, meditação</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-cyan-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <p className="font-semibold">Marketplace de Profissionais</p>
                    <p className="text-sm text-gray-400">Integrado na plataforma</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-cyan-500/30">
                <p className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                  R$ 79,90/mês
                </p>
                <p className="text-sm text-gray-400">Tudo integrado em uma plataforma</p>
              </div>
              <Button 
                onClick={() => setShowQuiz(true)}
                className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white py-6 rounded-xl shadow-2xl shadow-cyan-500/50 transition-all hover:scale-105"
              >
                Começar Agora
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="mt-12 text-center">
            <p className="text-2xl font-bold text-cyan-400">
              Economize R$ 239,80/mês (75% de desconto)
            </p>
            <p className="text-gray-400 mt-2">
              + Tudo integrado e sincronizado em tempo real
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto Para Transformar
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              Seu Corpo e Mente?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Comece com nosso quiz personalizado de 10 etapas e receba seu relatório preditivo de 90 dias.
          </p>
          <Button 
            onClick={() => setShowQuiz(true)}
            size="lg" 
            className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white px-12 py-6 text-lg rounded-xl shadow-2xl shadow-cyan-500/50 transition-all hover:scale-105"
          >
            Iniciar Quiz Gratuito
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 px-4">
        <div className="container mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 BioNexus. Todos os direitos reservados.</p>
          <div className="flex items-center justify-center gap-6 mt-4">
            <a href="#" className="hover:text-cyan-400 transition-colors">Termos</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Privacidade</a>
            <a href="#" className="hover:text-cyan-400 transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================
// ONBOARDING QUIZ COMPONENT (10 ETAPAS)
// ============================================

function OnboardingQuiz() {
  const [currentStep, setCurrentStep] = useState(1);
  const [quizData, setQuizData] = useState({
    goal: '',
    fitnessLevel: '',
    dietaryRestrictions: [] as string[],
    workoutPreference: '',
    availableTime: '',
    injuries: '',
    sleepQuality: '',
    stressLevel: '',
    motivation: '',
    budget: ''
  });

  const totalSteps = 10;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Salvar no Supabase e redirecionar para relatório
      console.log('Quiz completo:', quizData);
      // TODO: Implementar salvamento no Supabase
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <QuizStep
            title="Qual é o seu principal objetivo?"
            options={[
              { value: 'perda_peso', label: 'Perder Peso', icon: TrendingUp },
              { value: 'ganho_massa', label: 'Ganhar Massa Muscular', icon: Dumbbell },
              { value: 'definicao', label: 'Definição Muscular', icon: Award },
              { value: 'saude', label: 'Melhorar Saúde Geral', icon: Brain }
            ]}
            selected={quizData.goal}
            onSelect={(value) => setQuizData({ ...quizData, goal: value })}
          />
        );
      case 2:
        return (
          <QuizStep
            title="Qual é o seu nível de condicionamento?"
            options={[
              { value: 'iniciante', label: 'Iniciante', description: 'Pouca ou nenhuma experiência' },
              { value: 'intermediario', label: 'Intermediário', description: 'Treino regular há alguns meses' },
              { value: 'avancado', label: 'Avançado', description: 'Treino consistente há anos' }
            ]}
            selected={quizData.fitnessLevel}
            onSelect={(value) => setQuizData({ ...quizData, fitnessLevel: value })}
          />
        );
      case 3:
        return (
          <QuizStepMultiple
            title="Você tem alguma restrição alimentar?"
            options={[
              { value: 'vegano', label: 'Vegano' },
              { value: 'vegetariano', label: 'Vegetariano' },
              { value: 'lactose', label: 'Intolerância à Lactose' },
              { value: 'gluten', label: 'Intolerância ao Glúten' },
              { value: 'nenhuma', label: 'Nenhuma' }
            ]}
            selected={quizData.dietaryRestrictions}
            onSelect={(values) => setQuizData({ ...quizData, dietaryRestrictions: values })}
          />
        );
      case 4:
        return (
          <QuizStep
            title="Qual tipo de treino você prefere?"
            options={[
              { value: 'musculacao', label: 'Musculação' },
              { value: 'funcional', label: 'Treino Funcional' },
              { value: 'cardio', label: 'Cardio/Corrida' },
              { value: 'hiit', label: 'HIIT' },
              { value: 'yoga', label: 'Yoga/Pilates' }
            ]}
            selected={quizData.workoutPreference}
            onSelect={(value) => setQuizData({ ...quizData, workoutPreference: value })}
          />
        );
      case 5:
        return (
          <QuizStep
            title="Quanto tempo você tem para treinar por dia?"
            options={[
              { value: '30min', label: '30 minutos' },
              { value: '45min', label: '45 minutos' },
              { value: '60min', label: '1 hora' },
              { value: '90min', label: '1h30 ou mais' }
            ]}
            selected={quizData.availableTime}
            onSelect={(value) => setQuizData({ ...quizData, availableTime: value })}
          />
        );
      case 6:
        return (
          <QuizStep
            title="Você tem alguma lesão ou limitação física?"
            options={[
              { value: 'nenhuma', label: 'Nenhuma' },
              { value: 'joelho', label: 'Problemas no Joelho' },
              { value: 'costas', label: 'Dores nas Costas' },
              { value: 'ombro', label: 'Problemas no Ombro' },
              { value: 'outras', label: 'Outras' }
            ]}
            selected={quizData.injuries}
            onSelect={(value) => setQuizData({ ...quizData, injuries: value })}
          />
        );
      case 7:
        return (
          <QuizStep
            title="Como você avalia a qualidade do seu sono?"
            options={[
              { value: 'excelente', label: 'Excelente', description: '7-9h, sono profundo' },
              { value: 'boa', label: 'Boa', description: '6-7h, algumas interrupções' },
              { value: 'ruim', label: 'Ruim', description: 'Menos de 6h ou muito interrompido' }
            ]}
            selected={quizData.sleepQuality}
            onSelect={(value) => setQuizData({ ...quizData, sleepQuality: value })}
          />
        );
      case 8:
        return (
          <QuizStep
            title="Qual é o seu nível de estresse diário?"
            options={[
              { value: 'baixo', label: 'Baixo', description: 'Raramente me sinto estressado' },
              { value: 'moderado', label: 'Moderado', description: 'Estresse ocasional' },
              { value: 'alto', label: 'Alto', description: 'Frequentemente estressado' }
            ]}
            selected={quizData.stressLevel}
            onSelect={(value) => setQuizData({ ...quizData, stressLevel: value })}
          />
        );
      case 9:
        return (
          <QuizStep
            title="O que mais te motiva a treinar?"
            options={[
              { value: 'estetica', label: 'Estética/Aparência' },
              { value: 'saude', label: 'Saúde e Longevidade' },
              { value: 'performance', label: 'Performance Esportiva' },
              { value: 'mental', label: 'Bem-estar Mental' }
            ]}
            selected={quizData.motivation}
            onSelect={(value) => setQuizData({ ...quizData, motivation: value })}
          />
        );
      case 10:
        return (
          <QuizStep
            title="Qual é o seu orçamento mensal para fitness?"
            options={[
              { value: 'ate100', label: 'Até R$ 100' },
              { value: 'ate200', label: 'Até R$ 200' },
              { value: 'ate300', label: 'Até R$ 300' },
              { value: 'acima300', label: 'Acima de R$ 300' }
            ]}
            selected={quizData.budget}
            onSelect={(value) => setQuizData({ ...quizData, budget: value })}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white flex items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Etapa {currentStep} de {totalSteps}</span>
            <span className="text-sm text-cyan-400">{Math.round(progress)}%</span>
          </div>
          <div className="w-full h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-600 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Quiz Content */}
        <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/20 rounded-2xl p-8">
          {renderStep()}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-800">
            <Button
              onClick={handleBack}
              variant="outline"
              className="border-gray-700 text-gray-400 hover:bg-gray-800"
              disabled={currentStep === 1}
            >
              Voltar
            </Button>
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white"
            >
              {currentStep === totalSteps ? 'Finalizar' : 'Próximo'}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Quiz Step Component (Single Selection)
function QuizStep({ 
  title, 
  options, 
  selected, 
  onSelect 
}: { 
  title: string; 
  options: Array<{ value: string; label: string; description?: string; icon?: any }>; 
  selected: string; 
  onSelect: (value: string) => void;
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{title}</h2>
      <div className="space-y-3">
        {options.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.value}
              onClick={() => onSelect(option.value)}
              className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                selected === option.value
                  ? 'border-cyan-500 bg-cyan-500/10'
                  : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                {Icon && (
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    selected === option.value ? 'bg-cyan-500/20' : 'bg-gray-700'
                  }`}>
                    <Icon className={`w-5 h-5 ${selected === option.value ? 'text-cyan-400' : 'text-gray-400'}`} />
                  </div>
                )}
                <div className="flex-1">
                  <p className="font-semibold">{option.label}</p>
                  {option.description && (
                    <p className="text-sm text-gray-400 mt-1">{option.description}</p>
                  )}
                </div>
                {selected === option.value && (
                  <Check className="w-5 h-5 text-cyan-400" />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Quiz Step Component (Multiple Selection)
function QuizStepMultiple({ 
  title, 
  options, 
  selected, 
  onSelect 
}: { 
  title: string; 
  options: Array<{ value: string; label: string }>; 
  selected: string[]; 
  onSelect: (values: string[]) => void;
}) {
  const handleToggle = (value: string) => {
    if (selected.includes(value)) {
      onSelect(selected.filter(v => v !== value));
    } else {
      onSelect([...selected, value]);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">{title}</h2>
      <p className="text-sm text-gray-400 mb-6">Selecione todas que se aplicam</p>
      <div className="space-y-3">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleToggle(option.value)}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
              selected.includes(option.value)
                ? 'border-cyan-500 bg-cyan-500/10'
                : 'border-gray-700 hover:border-gray-600 bg-gray-800/50'
            }`}
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold">{option.label}</p>
              {selected.includes(option.value) && (
                <Check className="w-5 h-5 text-cyan-400" />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
