import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, BarChart3, AlertTriangle, TrendingUp, Zap, Shield } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * AFinanceira Integrity Flow - Home Page
 * Design: Forensic Tech Noir
 * Paleta: Preto profundo (#0a0e27) + Ciano neon (#00d4ff) + Verde neon (#39ff14) + Rosa (#ff006e)
 * Tipografia: IBM Plex Mono (headlines) + Inter (body)
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0e27] text-white overflow-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-[#0a0e27]/95 backdrop-blur-md border-b border-[#334155]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#00d4ff] rounded-lg flex items-center justify-center font-bold text-[#0a0e27]">
              AF
            </div>
            <span className="font-mono font-bold text-xl tracking-tight">AFinanceira</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#solucao" className="text-sm hover:text-[#00d4ff] transition">
              Solução
            </a>
            <a href="#diferenciais" className="text-sm hover:text-[#00d4ff] transition">
              Diferenciais
            </a>
            <a href="#casos" className="text-sm hover:text-[#00d4ff] transition">
              Casos
            </a>
            <Button className="bg-[#00d4ff] text-[#0a0e27] hover:bg-[#00d4ff]/90 font-bold">
              Solicitar Auditoria
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/10 via-transparent to-[#39ff14]/10"></div>
          <svg className="absolute w-full h-full" viewBox="0 0 1000 1000">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#00d4ff" strokeWidth="0.5" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="1000" height="1000" fill="url(#grid)" />
          </svg>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-block px-4 py-2 bg-[#1a1f3a] border border-[#00d4ff]/50 rounded-lg">
                  <span className="text-[#00d4ff] text-sm font-mono">🔍 CSI DO FLUXO FINANCEIRO</span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-mono font-bold leading-tight">
                  Detecte <span className="text-[#00d4ff]">Vazamento de Lucro</span> em Tempo Real
                </h1>
                <p className="text-xl text-[#a0aec0] leading-relaxed">
                  Enquanto a Legitimus protege sua porta, a <strong>AFinanceira</strong> protege seu cofre. Detectamos fraudes de afiliados, abuso de bônus e erros de cálculo que nenhuma ferramenta de KYC consegue pegar.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-[#00d4ff] text-[#0a0e27] hover:bg-[#00d4ff]/90 font-bold text-lg px-8 py-6 flex items-center gap-2">
                  Teste o Scanner <ArrowRight className="w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="border-[#00d4ff] text-[#00d4ff] hover:bg-[#00d4ff]/10 font-bold text-lg px-8 py-6"
                >
                  Ver Demonstração
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-[#334155]">
                <div>
                  <div className="text-3xl font-mono font-bold text-[#39ff14]">R$ 48k+</div>
                  <div className="text-sm text-[#a0aec0]">Vazamento Detectado/Mês</div>
                </div>
                <div>
                  <div className="text-3xl font-mono font-bold text-[#00d4ff]">22.4%</div>
                  <div className="text-sm text-[#a0aec0]">Abuso de Bônus Identificado</div>
                </div>
                <div>
                  <div className="text-3xl font-mono font-bold text-[#ff006e]">88.2%</div>
                  <div className="text-sm text-[#a0aec0]">Integridade de Afiliados</div>
                </div>
              </div>
            </div>

            {/* Right Visual */}
            <div className="relative h-96 lg:h-full hidden lg:block">
              <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/20 via-transparent to-[#39ff14]/20 rounded-2xl blur-3xl"></div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663617810322/8F363oWrLfJeK7X8ks68tS/hero-forensic-analysis-N3Cb26Sp7NfLziHYDNjqQH.webp"
                alt="Forensic Analysis"
                className="w-full h-full object-cover rounded-2xl border border-[#00d4ff]/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem vs Solution */}
      <section id="solucao" className="py-20 px-6 bg-[#1a1f3a]/50 border-y border-[#334155]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-mono font-bold text-center mb-16">
            O Problema que <span className="text-[#ff006e]">Legitimus Não Resolve</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Problem Card */}
            <Card className="bg-[#0a0e27] border-[#334155] p-8 hover:border-[#ff006e]/50 transition">
              <div className="flex items-start gap-4 mb-4">
                <AlertTriangle className="w-6 h-6 text-[#ff006e] flex-shrink-0 mt-1" />
                <h3 className="text-xl font-mono font-bold">Ferramentas de KYC Tradicionais</h3>
              </div>
              <p className="text-[#a0aec0] mb-4">
                Validam <strong>quem</strong> está entrando, mas são cegas para o que acontece depois.
              </p>
              <ul className="space-y-3 text-sm text-[#a0aec0]">
                <li>✗ Não detectam sindicatos de bônus</li>
                <li>✗ Não identificam fraude de afiliados</li>
                <li>✗ Não auditam erros de GGR/NGR</li>
                <li>✗ Não monitoram vazamento de lucro</li>
              </ul>
            </Card>

            {/* Solution Card */}
            <Card className="bg-[#0a0e27] border-[#00d4ff]/50 p-8 hover:border-[#00d4ff] transition">
              <div className="flex items-start gap-4 mb-4">
                <Shield className="w-6 h-6 text-[#00d4ff] flex-shrink-0 mt-1" />
                <h3 className="text-xl font-mono font-bold">AFinanceira Integrity Flow</h3>
              </div>
              <p className="text-[#a0aec0] mb-4">
                Audita <strong>como</strong> o dinheiro se move e <strong>onde</strong> ele está vazando.
              </p>
              <ul className="space-y-3 text-sm text-[#a0aec0]">
                <li>✓ Detecção de Abuso de Bônus (BAI)</li>
                <li>✓ Auditoria de Integridade de Afiliados</li>
                <li>✓ Análise de NGR em Tempo Real</li>
                <li>✓ Relatórios de Vazamento de Lucro</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-mono font-bold text-center mb-16">
            Os <span className="text-[#39ff14]">Três Pilares</span> da Integridade
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pilar 1 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#00d4ff]/50 transition group">
              <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#00d4ff]/30 transition">
                <BarChart3 className="w-6 h-6 text-[#00d4ff]" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-3">Auditoria de Afiliados</h3>
              <p className="text-[#a0aec0] text-sm leading-relaxed">
                Cruzamos dados de CPA pago vs LTV real para identificar "comissões fantasmas" e fraudes de atribuição que drenam seu lucro.
              </p>
            </Card>

            {/* Pilar 2 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#39ff14]/50 transition group">
              <div className="w-12 h-12 bg-[#39ff14]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#39ff14]/30 transition">
                <TrendingUp className="w-6 h-6 text-[#39ff14]" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-3">Detecção de Bônus Abuse</h3>
              <p className="text-[#a0aec0] text-sm leading-relaxed">
                Sindicatos organizados exploram bônus de boas-vindas. Nós identificamos padrões de comportamento que indicam abuso industrial.
              </p>
            </Card>

            {/* Pilar 3 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#ff006e]/50 transition group">
              <div className="w-12 h-12 bg-[#ff006e]/20 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#ff006e]/30 transition">
                <Zap className="w-6 h-6 text-[#ff006e]" />
              </div>
              <h3 className="text-xl font-mono font-bold mb-3">Auditoria de NGR em Tempo Real</h3>
              <p className="text-[#a0aec0] text-sm leading-relaxed">
                Garantimos que seus cálculos de imposto e taxas de provedores estão corretos, evitando pagamentos excessivos.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 px-6 bg-[#1a1f3a]/50 border-y border-[#334155]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-mono font-bold text-center mb-4">
            Dashboard de <span className="text-[#00d4ff]">Integridade Financeira</span>
          </h2>
          <p className="text-center text-[#a0aec0] mb-12 max-w-2xl mx-auto">
            Visualize em tempo real onde seu dinheiro está vazando. Cada métrica é um ponto de ação.
          </p>

          <div className="relative rounded-2xl overflow-hidden border border-[#334155] hover:border-[#00d4ff]/50 transition">
            <img
              src="https://d2xsxph8kpxj0f.cloudfront.net/310519663617810322/8F363oWrLfJeK7X8ks68tS/profit-leakage-visual-dRxgV2yYEhK8szKetHRJo3.webp"
              alt="Dashboard Preview"
              className="w-full h-auto"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e27] via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Casos de Uso */}
      <section id="casos" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-mono font-bold text-center mb-16">
            Casos de <span className="text-[#39ff14]">Detecção</span>
          </h2>

          <div className="space-y-6">
            {/* Caso 1 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#ff006e]/50 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#ff006e]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="font-mono font-bold text-[#ff006e]">01</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-mono font-bold mb-2">Sindicato de Bônus Detectado</h3>
                  <p className="text-[#a0aec0] mb-3">
                    Uma operadora estava perdendo R$ 15k/mês em bônus. Identificamos 47 contas com padrão idêntico de saque. Resultado: 22.4% de redução em abuso de bônus.
                  </p>
                  <div className="text-sm font-mono text-[#39ff14]">Economia: R$ 180k/ano</div>
                </div>
              </div>
            </Card>

            {/* Caso 2 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#00d4ff]/50 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#00d4ff]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="font-mono font-bold text-[#00d4ff]">02</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-mono font-bold mb-2">Fraude de Afiliado Identificada</h3>
                  <p className="text-[#a0aec0] mb-3">
                    Um afiliado recebia R$ 42k em comissões, mas o LTV dos jogadores era apenas R$ 8.50. Bloqueamos e recuperamos R$ 38.5k em comissões fraudulentas.
                  </p>
                  <div className="text-sm font-mono text-[#39ff14]">Recuperação: R$ 38.5k</div>
                </div>
              </div>
            </Card>

            {/* Caso 3 */}
            <Card className="bg-[#1a1f3a] border-[#334155] p-8 hover:border-[#39ff14]/50 transition">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#39ff14]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="font-mono font-bold text-[#39ff14]">03</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-mono font-bold mb-2">Erro de Cálculo de NGR Corrigido</h3>
                  <p className="text-[#a0aec0] mb-3">
                    Auditoria revelou erro no cálculo de NGR que fazia a operadora pagar 2.3% a mais em impostos. Correção retroativa: R$ 127k recuperados.
                  </p>
                  <div className="text-sm font-mono text-[#39ff14]">Recuperação: R$ 127k</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-6 bg-gradient-to-r from-[#00d4ff]/10 via-transparent to-[#39ff14]/10 border-t border-[#334155]">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl lg:text-5xl font-mono font-bold">
            Pronto para <span className="text-[#00d4ff]">Blindar seu Negócio</span>?
          </h2>
          <p className="text-xl text-[#a0aec0]">
            Solicite uma auditoria gratuita de 30 dias. Sem compromisso. Você verá exatamente onde está perdendo dinheiro.
          </p>
          <Button className="bg-[#00d4ff] text-[#0a0e27] hover:bg-[#00d4ff]/90 font-bold text-lg px-12 py-6">
            Solicitar Auditoria Gratuita
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#334155] bg-[#0f1419]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[#00d4ff] rounded-lg flex items-center justify-center font-bold text-[#0a0e27] text-sm">
                  AF
                </div>
                <span className="font-mono font-bold">AFinanceira</span>
              </div>
              <p className="text-sm text-[#a0aec0]">O CSI do Fluxo Financeiro</p>
            </div>
            <div>
              <h4 className="font-mono font-bold mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-[#a0aec0]">
                <li><a href="#" className="hover:text-[#00d4ff] transition">Integrity Flow</a></li>
                <li><a href="#" className="hover:text-[#00d4ff] transition">BPO Financeiro</a></li>
                <li><a href="#" className="hover:text-[#00d4ff] transition">Auditoria</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-[#a0aec0]">
                <li><a href="#" className="hover:text-[#00d4ff] transition">Sobre</a></li>
                <li><a href="#" className="hover:text-[#00d4ff] transition">Blog</a></li>
                <li><a href="#" className="hover:text-[#00d4ff] transition">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-[#a0aec0]">
                <li><a href="#" className="hover:text-[#00d4ff] transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-[#00d4ff] transition">Termos</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#334155] pt-8 text-center text-sm text-[#a0aec0]">
            <p>© 2026 AFinanceira. Todos os direitos reservados. Campina Grande, PB.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
