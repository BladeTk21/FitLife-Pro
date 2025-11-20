'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle, Star, Users, TrendingUp, Award, Dumbbell, Apple, ChefHat, Target, Zap, Shield } from 'lucide-react';

export default function LandingPage() {
  const [showQuiz, setShowQuiz] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50">
      {/* Header/Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              FitLife Pro
            </span>
          </div>
          <div className="hidden md:flex gap-6 items-center">
            <a href="#beneficios" className="text-gray-700 hover:text-orange-600 transition">Benefícios</a>
            <a href="#depoimentos" className="text-gray-700 hover:text-orange-600 transition">Depoimentos</a>
            <a href="#planos" className="text-gray-700 hover:text-orange-600 transition">Planos</a>
            <a href="/admin" className="text-sm text-gray-500 hover:text-orange-600 transition">Admin</a>
          </div>
          <button 
            onClick={() => setShowQuiz(true)}
            className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 py-2.5 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
          >
            Começar Agora
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-medium">
                <Star className="w-4 h-4 fill-current" />
                Mais de 10.000 vidas transformadas
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                Transforme Seu{' '}
                <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                  Corpo e Mente
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                Planos personalizados de treino e nutrição criados especialmente para você. 
                Alcance seus objetivos com acompanhamento profissional e resultados garantidos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => setShowQuiz(true)}
                  className="group bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Começar Minha Transformação
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-bold text-lg hover:border-orange-500 hover:text-orange-600 transition-all duration-300">
                  Ver Resultados
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500 border-2 border-white" />
                    ))}
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold text-gray-900">+10.000</div>
                    <div className="text-gray-600">Alunos ativos</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                  ))}
                  <span className="ml-2 font-semibold text-gray-900">4.9/5</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-pink-600 rounded-3xl blur-3xl opacity-20" />
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-gray-900">Seus Resultados</h3>
                  <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                    Em progresso
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl">
                    <Dumbbell className="w-8 h-8 text-orange-600 mb-2" />
                    <div className="text-3xl font-bold text-gray-900">156</div>
                    <div className="text-sm text-gray-600">Treinos completos</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-2xl">
                    <Apple className="w-8 h-8 text-pink-600 mb-2" />
                    <div className="text-3xl font-bold text-gray-900">89</div>
                    <div className="text-sm text-gray-600">Receitas seguidas</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-2xl">
                    <Target className="w-8 h-8 text-purple-600 mb-2" />
                    <div className="text-3xl font-bold text-gray-900">-12kg</div>
                    <div className="text-sm text-gray-600">Peso perdido</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl">
                    <TrendingUp className="w-8 h-8 text-blue-600 mb-2" />
                    <div className="text-3xl font-bold text-gray-900">94%</div>
                    <div className="text-sm text-gray-600">Meta atingida</div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-orange-500 to-pink-600 p-6 rounded-2xl text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-semibold">Próximo treino</span>
                    <span className="text-sm bg-white/20 px-3 py-1 rounded-full">Hoje, 18:00</span>
                  </div>
                  <div className="text-2xl font-bold">Treino de Pernas Intenso</div>
                  <div className="text-sm opacity-90 mt-2">45 minutos • Nível Intermediário</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section id="beneficios" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Por Que Escolher a{' '}
              <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                FitLife Pro?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tudo que você precisa para alcançar seus objetivos em um só lugar
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Target,
                title: 'Planos Personalizados',
                description: 'Treinos e dietas criados especificamente para seu corpo, objetivo e rotina',
                color: 'from-orange-500 to-orange-600'
              },
              {
                icon: ChefHat,
                title: 'Receitas Deliciosas',
                description: 'Mais de 500 receitas saudáveis e saborosas para variar seu cardápio',
                color: 'from-pink-500 to-pink-600'
              },
              {
                icon: Dumbbell,
                title: 'Variações de Treino',
                description: 'Centenas de exercícios diferentes para nunca cair na rotina',
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: Users,
                title: 'Comunidade Ativa',
                description: 'Conecte-se com milhares de pessoas na mesma jornada que você',
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: TrendingUp,
                title: 'Acompanhamento Real',
                description: 'Monitore seu progresso com gráficos e estatísticas detalhadas',
                color: 'from-green-500 to-green-600'
              },
              {
                icon: Shield,
                title: 'Garantia de Resultados',
                description: 'Se não ver resultados em 30 dias, devolvemos seu dinheiro',
                color: 'from-red-500 to-red-600'
              }
            ].map((benefit, index) => (
              <div 
                key={index}
                className="group bg-white border-2 border-gray-100 rounded-2xl p-8 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${benefit.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <benefit.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-20 bg-gradient-to-br from-orange-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Histórias de{' '}
              <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                Transformação
              </span>
            </h2>
            <p className="text-xl text-gray-600">Veja o que nossos alunos estão dizendo</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Maria Silva',
                role: 'Perdeu 18kg em 4 meses',
                image: '👩',
                text: 'Nunca imaginei que conseguiria! Os treinos são desafiadores mas possíveis, e as receitas são deliciosas. Mudou minha vida!',
                rating: 5
              },
              {
                name: 'João Santos',
                role: 'Ganhou 8kg de massa muscular',
                image: '👨',
                text: 'Finalmente encontrei um programa que funciona de verdade. O acompanhamento é incrível e os resultados aparecem rápido!',
                rating: 5
              },
              {
                name: 'Ana Costa',
                role: 'Melhorou saúde e disposição',
                image: '👩‍🦰',
                text: 'Além de perder peso, ganhei muita disposição e saúde. A comunidade é super motivadora e os profissionais são excelentes!',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-3xl">
                    {testimonial.image}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Escolha Seu{' '}
              <span className="bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                Plano Ideal
              </span>
            </h2>
            <p className="text-xl text-gray-600">Investimento que transforma vidas</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Mensal',
                price: 'R$ 97',
                period: '/mês',
                popular: false,
                features: [
                  'Plano de treino personalizado',
                  'Plano alimentar básico',
                  'Acesso à comunidade',
                  'Suporte por email',
                  'App mobile'
                ]
              },
              {
                name: 'Trimestral',
                price: 'R$ 67',
                period: '/mês',
                popular: true,
                features: [
                  'Tudo do plano mensal',
                  'Receitas exclusivas ilimitadas',
                  'Variações de treino semanais',
                  'Suporte prioritário',
                  'Consultoria nutricional',
                  'Desconto de 30%'
                ]
              },
              {
                name: 'Anual',
                price: 'R$ 47',
                period: '/mês',
                popular: false,
                features: [
                  'Tudo do plano trimestral',
                  'Acompanhamento 1 a 1',
                  'Ajustes ilimitados no plano',
                  'Acesso vitalício à comunidade',
                  'Bônus: Curso de suplementação',
                  'Desconto de 50%'
                ]
              }
            ].map((plan, index) => (
              <div 
                key={index}
                className={`relative rounded-3xl p-8 ${
                  plan.popular 
                    ? 'bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-2xl scale-105' 
                    : 'bg-white border-2 border-gray-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-400 text-gray-900 px-6 py-2 rounded-full font-bold text-sm shadow-lg">
                    MAIS POPULAR
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-gray-900'}`}>
                    {plan.name}
                  </h3>
                  <div className="flex items-end justify-center gap-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className={`text-lg mb-2 ${plan.popular ? 'text-white/80' : 'text-gray-600'}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className={`w-6 h-6 flex-shrink-0 ${plan.popular ? 'text-white' : 'text-green-500'}`} />
                      <span className={plan.popular ? 'text-white' : 'text-gray-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button 
                  onClick={() => setShowQuiz(true)}
                  className={`w-full py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 ${
                    plan.popular
                      ? 'bg-white text-orange-600 hover:shadow-xl'
                      : 'bg-gradient-to-r from-orange-500 to-pink-600 text-white hover:shadow-xl'
                  }`}
                >
                  Começar Agora
                </button>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              <Shield className="w-5 h-5 inline mr-2 text-green-600" />
              Garantia de 30 dias - Se não gostar, devolvemos seu dinheiro
            </p>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Award className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Pronto Para Transformar Sua Vida?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a mais de 10.000 pessoas que já transformaram seus corpos e mentes
          </p>
          <button 
            onClick={() => setShowQuiz(true)}
            className="bg-white text-orange-600 px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 inline-flex items-center gap-3"
          >
            Começar Minha Jornada Agora
            <Zap className="w-6 h-6" />
          </button>
          <p className="mt-6 text-sm opacity-75">
            Sem compromisso • Cancele quando quiser • Garantia de 30 dias
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">FitLife Pro</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transformando vidas através da saúde e bem-estar
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Planos</a></li>
                <li><a href="#" className="hover:text-white transition">Treinos</a></li>
                <li><a href="#" className="hover:text-white transition">Receitas</a></li>
                <li><a href="#" className="hover:text-white transition">App Mobile</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Carreiras</a></li>
                <li><a href="#" className="hover:text-white transition">Contato</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
                <li><a href="/admin" className="hover:text-white transition">Admin</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>© 2024 FitLife Pro. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Quiz Modal */}
      {showQuiz && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-3xl font-bold text-gray-900">Vamos Personalizar Seu Plano</h3>
              <button 
                onClick={() => setShowQuiz(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <QuizForm onComplete={() => {
              setShowQuiz(false);
              window.location.href = '/dashboard';
            }} />
          </div>
        </div>
      )}
    </div>
  );
}

function QuizForm({ onComplete }: { onComplete: () => void }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    height: '',
    goal: '',
    experience: '',
    availability: '',
    restrictions: '',
    motivation: ''
  });

  const totalSteps = 5;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      // Salvar dados e redirecionar
      localStorage.setItem('userProfile', JSON.stringify(formData));
      onComplete();
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Passo {step} de {totalSteps}</span>
          <span>{Math.round((step / totalSteps) * 100)}%</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-orange-500 to-pink-600 transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1: Informações Básicas */}
      {step === 1 && (
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Informações Básicas</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nome Completo</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
              placeholder="Seu nome"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Idade</label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => updateField('age', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
                placeholder="25"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gênero</label>
              <select
                value={formData.gender}
                onChange={(e) => updateField('gender', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
              >
                <option value="">Selecione</option>
                <option value="masculino">Masculino</option>
                <option value="feminino">Feminino</option>
                <option value="outro">Outro</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Peso (kg)</label>
              <input
                type="number"
                value={formData.weight}
                onChange={(e) => updateField('weight', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
                placeholder="70"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Altura (cm)</label>
              <input
                type="number"
                value={formData.height}
                onChange={(e) => updateField('height', e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
                placeholder="170"
              />
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Objetivos */}
      {step === 2 && (
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Qual é Seu Objetivo Principal?</h4>
          
          <div className="grid gap-3">
            {[
              { value: 'perder-peso', label: 'Perder Peso', icon: '🔥' },
              { value: 'ganhar-massa', label: 'Ganhar Massa Muscular', icon: '💪' },
              { value: 'definir', label: 'Definir o Corpo', icon: '⚡' },
              { value: 'saude', label: 'Melhorar Saúde Geral', icon: '❤️' },
              { value: 'performance', label: 'Aumentar Performance', icon: '🚀' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => updateField('goal', option.value)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  formData.goal === option.value
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <span className="text-2xl mr-3">{option.icon}</span>
                <span className="font-semibold">{option.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: Experiência */}
      {step === 3 && (
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Qual Sua Experiência com Treinos?</h4>
          
          <div className="grid gap-3">
            {[
              { value: 'iniciante', label: 'Iniciante', desc: 'Nunca treinei ou parei há muito tempo' },
              { value: 'intermediario', label: 'Intermediário', desc: 'Treino há alguns meses regularmente' },
              { value: 'avancado', label: 'Avançado', desc: 'Treino há anos com consistência' }
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => updateField('experience', option.value)}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  formData.experience === option.value
                    ? 'border-orange-500 bg-orange-50'
                    : 'border-gray-200 hover:border-orange-300'
                }`}
              >
                <div className="font-semibold text-gray-900">{option.label}</div>
                <div className="text-sm text-gray-600 mt-1">{option.desc}</div>
              </button>
            ))}
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantos dias por semana você pode treinar?
            </label>
            <select
              value={formData.availability}
              onChange={(e) => updateField('availability', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
            >
              <option value="">Selecione</option>
              <option value="2-3">2-3 dias</option>
              <option value="4-5">4-5 dias</option>
              <option value="6-7">6-7 dias</option>
            </select>
          </div>
        </div>
      )}

      {/* Step 4: Restrições */}
      {step === 4 && (
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Restrições Alimentares ou de Saúde</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Você tem alguma restrição alimentar?
            </label>
            <textarea
              value={formData.restrictions}
              onChange={(e) => updateField('restrictions', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition h-32 resize-none"
              placeholder="Ex: Intolerância à lactose, vegetariano, alergia a frutos do mar..."
            />
          </div>

          <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800">
              <strong>Importante:</strong> Essas informações nos ajudam a personalizar seu plano alimentar. 
              Se tiver condições médicas sérias, consulte um profissional de saúde.
            </p>
          </div>
        </div>
      )}

      {/* Step 5: Motivação */}
      {step === 5 && (
        <div className="space-y-4">
          <h4 className="text-xl font-bold text-gray-900 mb-4">Última Pergunta!</h4>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              O que mais te motiva a começar essa transformação?
            </label>
            <textarea
              value={formData.motivation}
              onChange={(e) => updateField('motivation', e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition h-32 resize-none"
              placeholder="Conte-nos sua história e o que te trouxe até aqui..."
            />
          </div>

          <div className="bg-gradient-to-r from-orange-50 to-pink-50 border-2 border-orange-200 rounded-xl p-6">
            <h5 className="font-bold text-gray-900 mb-2">🎉 Você está quase lá!</h5>
            <p className="text-sm text-gray-700">
              Com base nas suas respostas, vamos criar um plano 100% personalizado para você. 
              Prepare-se para ver resultados reais!
            </p>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 pt-6">
        {step > 1 && (
          <button
            onClick={handleBack}
            className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:border-gray-400 transition"
          >
            Voltar
          </button>
        )}
        
        <button
          onClick={handleNext}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg transition"
        >
          {step === totalSteps ? 'Criar Meu Plano' : 'Próximo'}
        </button>
      </div>
    </div>
  );
}