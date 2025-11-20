'use client';

import { useState } from 'react';
import { Dumbbell, Users, TrendingUp, DollarSign, Eye, EyeOff, LogOut, UserPlus, Link as LinkIcon, Copy, Check } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de login - em produção, validar com backend
    if (email && password) {
      setIsAuthenticated(true);
    }
  };

  const copyAffiliateLink = (influencer: string) => {
    const link = `https://fitlifepro.com/?ref=${influencer.toLowerCase().replace(' ', '')}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(influencer);
    setTimeout(() => setCopiedLink(null), 2000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-pink-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Dumbbell className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin FitLife Pro</h1>
              <p className="text-gray-600">Acesso exclusivo para administradores</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition"
                  placeholder="admin@fitlifepro.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-orange-500 focus:outline-none transition pr-12"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition"
              >
                Entrar no Painel
              </button>
            </form>

            <div className="mt-6 text-center">
              <a href="/" className="text-sm text-gray-600 hover:text-orange-600 transition">
                ← Voltar para o site
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Painel Admin</h1>
                <p className="text-sm text-gray-600">FitLife Pro</p>
              </div>
            </div>

            <button
              onClick={() => setIsAuthenticated(false)}
              className="flex items-center gap-2 text-gray-700 hover:text-red-600 transition"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Sair</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-sm font-semibold text-green-600">+12%</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">10.247</div>
            <div className="text-sm text-gray-600">Usuários Ativos</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-sm font-semibold text-green-600">+8%</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">R$ 487k</div>
            <div className="text-sm text-gray-600">Receita Mensal</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-sm font-semibold text-green-600">+15%</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">94.2%</div>
            <div className="text-sm text-gray-600">Taxa de Conversão</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-sm font-semibold text-green-600">+23</span>
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">156</div>
            <div className="text-sm text-gray-600">Novos Hoje</div>
          </div>
        </div>

        {/* Influencers Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Influenciadores Parceiros</h2>
            <button className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition">
              <UserPlus className="w-5 h-5" />
              Adicionar Influenciador
            </button>
          </div>

          <div className="space-y-4">
            {[
              { name: 'João Fitness', followers: '250k', sales: 'R$ 45.2k', commission: 'R$ 9.0k', status: 'Ativo' },
              { name: 'Maria Saúde', followers: '180k', sales: 'R$ 32.8k', commission: 'R$ 6.5k', status: 'Ativo' },
              { name: 'Carlos Treino', followers: '420k', sales: 'R$ 78.5k', commission: 'R$ 15.7k', status: 'Ativo' },
              { name: 'Ana Nutrição', followers: '310k', sales: 'R$ 56.3k', commission: 'R$ 11.2k', status: 'Ativo' },
              { name: 'Pedro Wellness', followers: '95k', sales: 'R$ 18.9k', commission: 'R$ 3.7k', status: 'Ativo' }
            ].map((influencer, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {influencer.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{influencer.name}</div>
                    <div className="text-sm text-gray-600">{influencer.followers} seguidores</div>
                  </div>
                </div>

                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Vendas</div>
                    <div className="font-semibold text-gray-900">{influencer.sales}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Comissão</div>
                    <div className="font-semibold text-green-600">{influencer.commission}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-gray-600">Status</div>
                    <div className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-semibold">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      {influencer.status}
                    </div>
                  </div>
                  <button
                    onClick={() => copyAffiliateLink(influencer.name)}
                    className="flex items-center gap-2 text-orange-600 hover:text-orange-700 font-semibold transition"
                  >
                    {copiedLink === influencer.name ? (
                      <>
                        <Check className="w-5 h-5" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5" />
                        Copiar Link
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Vendas Recentes</h3>
            <div className="space-y-3">
              {[
                { user: 'Maria S.', plan: 'Anual', value: 'R$ 564', time: '2 min atrás' },
                { user: 'João P.', plan: 'Trimestral', value: 'R$ 201', time: '5 min atrás' },
                { user: 'Ana C.', plan: 'Mensal', value: 'R$ 97', time: '12 min atrás' },
                { user: 'Carlos M.', plan: 'Anual', value: 'R$ 564', time: '18 min atrás' },
                { user: 'Paula R.', plan: 'Trimestral', value: 'R$ 201', time: '25 min atrás' }
              ].map((sale, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                      {sale.user.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{sale.user}</div>
                      <div className="text-sm text-gray-600">Plano {sale.plan}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-green-600">{sale.value}</div>
                    <div className="text-xs text-gray-500">{sale.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Top Influenciadores do Mês</h3>
            <div className="space-y-3">
              {[
                { name: 'Carlos Treino', sales: 156, revenue: 'R$ 78.5k', badge: '🥇' },
                { name: 'Ana Nutrição', sales: 112, revenue: 'R$ 56.3k', badge: '🥈' },
                { name: 'João Fitness', sales: 89, revenue: 'R$ 45.2k', badge: '🥉' },
                { name: 'Maria Saúde', sales: 67, revenue: 'R$ 32.8k', badge: '4º' },
                { name: 'Pedro Wellness', sales: 42, revenue: 'R$ 18.9k', badge: '5º' }
              ].map((top, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                      {top.badge}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{top.name}</div>
                      <div className="text-sm text-gray-600">{top.sales} vendas</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900">{top.revenue}</div>
                    <div className="text-xs text-green-600">+{Math.floor(Math.random() * 20 + 5)}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}