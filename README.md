# 🚗 G.S.A Performance Automotiva

> **Plataforma Elite de Componentes e Performance Automotiva**

Site moderno, responsivo e otimizado para apresentar produtos premium de performance automotiva, com foco em educação técnica, manutenção preventiva e venda de componentes de alta qualidade.

---

## 📋 Visão Geral

G.S.A Performance é uma plataforma de e-commerce especializada em componentes automotivos premium. O site combina:

- ✅ **Design moderno e exclusivo** — cores profissionais (azul marinho, branco gelo, vermelho esportivo)
- ✅ **Seções educativas** — guia completo sobre manutenção, erros comuns e performance
- ✅ **Modal de busca integrado** — pesquisa rápida de produtos
- ✅ **Responsividade total** — desktop, tablet e mobile otimizados
- ✅ **Oferta relâmpago** — promoções destaque com design atrativo
- ✅ **FAQ expandível** — perguntas frequentes sobre manutenção e performance
- ✅ **Contato técnico** — formulário para dúvidas sobre manutenção
- ✅ **Newsletter** — captura de e-mails para ofertas exclusivas
- ✅ **Vídeo integrado** — YouTube Shorts ou vídeo local em 16:9

---

## 🗂️ Estrutura do Projeto

```
GSA-Performance/
│
├── index.html                 # Página principal
├── style.css                  # Estilos gerais do site
├── search.css                 # Estilos do modal de busca e seções
├── index.js                   # Lógica de interação (modal, FAQ, forms)
│
├── auxiliares-nav-1/          # Navegação secundária
│   ├── produto.html           # Página de produtos
│   ├── produto.js             # Lógica de produtos (favoritos, carrinho)
│   └── sobre.html             # Página sobre a empresa
│
├── auxiliares-nav-2/          # Navegação de usuário
│   ├── favorito.html          # Página de favoritos
│   └── carrinho.html          # Página do carrinho de compras
│
├── img/                       # Imagens em WebP (recomendado)
│   ├── icone-motor.webp
│   ├── icone-ecu.webp
│   ├── icone-performance.webp
│   ├── erro-oleo.webp
│   ├── erro-combustivel.webp
│   ├── erro-pneus.webp
│   ├── erro-performance.webp
│   ├── erro-sensores.webp
│   ├── erro-suspensao.webp
│   └── [outras imagens]
│
└── README.md                  # Este arquivo
```

---

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| **Azul Marinho** | `#1f3a8a` / `#3b82f6` | Botões, destaques, links |
| **Branco Gelo** | `#e6eef8` / `#ccd7ff` | Textos principais |
| **Cinza Escuro** | `#17182b` / `#1f2937` | Fundo |
| **Vermelho Esportivo** | `#ff3838` / `#cc0000` | Alertas, ofertas |
| **Cyan/Turquesa** | `#06b6d4` | Destaque secundário |

---

## 🚀 Seções Principais

### 1. **Hero / Principal**
- Apresentação da marca com animação
- CTA "Cuidados com seu Carro" (âncora para seção específica)
- Carrossel de imagens automático

### 2. **Info Boxes**
- 3 cards informativos
- Design diferenciado por cor
- Links para ações específicas

### 3. **Oferta Relâmpago**
- Destaque de promoção com badge
- CTA destacado com sombra dinâmica

### 4. **Certificações & Qualidade**
- Grid de 4 certificações
- Hover animado
- Ícones e descrições

### 5. **Mini-FAQ**
- Perguntas rápidas sobre o site
- Respostas diretas e concisas

### 6. **Seção de Vídeo (Filosofia)**
- Título: "A Engenharia por Trás da Performance"
- Suporta iframe YouTube ou vídeo local
- Layout 16:9 com overlay suave

### 7. **Newsletter**
- Captura de e-mail
- Promessa de ofertas exclusivas
- Validação de entrada

### 8. **Cuidados com seu Carro** ⭐
Seção educativa completa com:

#### 8.1 Analogia Educativa
- Motor = Coração
- Chip ECU = Cérebro
- Upgrades = Treino

#### 8.2 Erros Comuns (6 cards)
1. **Troca de óleo irregular** → desgaste do motor
2. **Combustível inadequado** → falhas no desempenho
3. **Pneus desgastados** → segurança comprometida
4. **Dirigir agressivo sem preparação** → desgaste prematuro
5. **Ignorar eletrônica/sensores** → falhas no ECU
6. **Negligenciar suspensão** → perda de controle

Cada card contém:
- Imagem (WebP recomendado)
- Título
- Descrição problema/consequência/solução
- Link para produto recomendado

#### 8.3 Container de Vídeo
- YouTube Shorts ou vídeo local
- Responsivo 16:9 ou 9:16

#### 8.4 FAQ Expandível
- 6 perguntas sobre manutenção
- Respostas detalhadas
- Animação suave ao expandir

#### 8.5 Formulário de Contato
- Email do usuário
- Textarea para dúvida
- Validação básica

---

## 🛠️ Tecnologias

- **HTML5** — Estrutura semântica
- **CSS3** — Gradientes, animações, flexbox, grid
- **JavaScript Vanilla** — Sem dependências externas
- **Google Fonts** — Orbitron (headlines), Poppins (body)
- **WebP** — Imagens otimizadas (recomendado)

---

## 📱 Responsividade

Breakpoints principais:
- **Desktop** — 1024px+
- **Tablet** — 768px - 1023px
- **Mobile** — < 768px

Todos os componentes adaptam-se automaticamente via media queries.

---

## 🎯 Funcionalidades

### Modal de Busca
- Atalho: clique no botão "Buscar" ou Menu
- Fechar: Esc ou clique fora
- Animação suave entrada/saída

### FAQ Expandível
- Clique para expandir/recolher
- Ícone rotativo (+/×)
- Transição suave da altura

### Formulário de Contato
- Validação HTML5 (email obrigatório)
- Resposta visual (alert) ao enviar
- Reset automático do formulário

### Newsletter
- Email único requerido
- Feedback ao inscrever
- Estilo consistente com site

---

## 📥 Como Usar

### 1. Clonar / Baixar o Projeto
```bash
git clone https://seu-repo.git
cd GSA-Performance
```

### 2. Abrir Localmente
- Abra `index.html` em um navegador moderno
- Ou use um servidor local:
  ```bash
  python -m http.server 8000
  # ou
  npx http-server
  ```

### 3. Editar Conteúdo
- **index.html** — estrutura e conteúdo
- **style.css** — estilos gerais
- **search.css** — estilos de seções específicas
- **index.js** — lógica interativa

---

## 🖼️ Imagens Recomendadas

Todas em **WebP** (conversão automática em ferramentas online):

| Arquivo | Dimensões | Uso |
|---------|-----------|-----|
| `icone-motor.webp` | 80×80px | Ícone analogia |
| `icone-ecu.webp` | 80×80px | Ícone analogia |
| `icone-performance.webp` | 80×80px | Ícone analogia |
| `erro-oleo.webp` | 320×140px | Card erro |
| `erro-combustivel.webp` | 320×140px | Card erro |
| `erro-pneus.webp` | 320×140px | Card erro |
| `erro-performance.webp` | 320×140px | Card erro |
| `erro-sensores.webp` | 320×140px | Card erro |
| `erro-suspensao.webp` | 320×140px | Card erro |

---

## 🔗 Links Importantes

- **Produtos:** `/auxiliares-nav-1/produto.html`
- **Sobre:** `/auxiliares-nav-1/sobre.html`
- **Favoritos:** `/auxiliares-nav-2/favorito.html`
- **Carrinho:** `/auxiliares-nav-2/carrinho.html`

---

## 📝 Notas de Desenvolvimento

- ✅ Sem dependências externas (CSS/JS puro)
- ✅ Otimizado para SEO básico
- ✅ Acessibilidade melhorada (labels, titles, roles)
- ✅ Performance primeira (imagens WebP, CSS minificado recomendado)
- ⚠️ Formulários atualmente mostram alert (integrar backend quando pronto)
- ⚠️ Vídeo YouTube usa embed padrão (considerar self-hosted para privacidade)

---

## 🚀 Melhorias Futuras

- [ ] Backend para armazenar favoritos/carrinho
- [ ] Integração com gateway de pagamento
- [ ] Sistema de autenticação (login/cadastro)
- [ ] Dashboard de pedidos
- [ ] Chat de suporte técnico
- [ ] Análise de dados (Google Analytics)
- [ ] PWA (Progressive Web App)

---

## 👤 Autor

**G.S.A Performance** — Plataforma de Performance Automotiva Premium

---

## 📄 Licença

Projeto privado. Todos os direitos reservados © 2025 G.S.A Performance.

---

## 📞 Suporte

Para dúvidas técnicas ou funcionalidades, use o formulário de contato na seção **Cuidados com seu Carro**.

---

**Última atualização:** Novembro 2025
**Versão:** 1.0.0