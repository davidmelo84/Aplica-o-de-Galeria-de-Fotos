# 📸 Galeria de Fotos - Aplicação Web Dinâmica

Aplicação web moderna e responsiva para visualização, busca e filtragem de fotos com integração à API do Unsplash, proporcionando uma experiência visual rica e sempre atualizada.

![React](https://img.shields.io/badge/React-18.x-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC)
![Unsplash API](https://img.shields.io/badge/Unsplash-API-000000)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Sobre o Projeto

Esta aplicação foi desenvolvida para proporcionar uma experiência visual agradável na navegação de galerias de fotos, com recursos de busca em tempo real, design responsivo e integração com a API do Unsplash para fotos sempre atualizadas e de alta qualidade.

## ✨ Funcionalidades

### Requisitos Implementados

- ✅ **Layout Completo**
  - Cabeçalho centralizado com título "Galeria de Fotos"
  - Grid responsivo de fotos
  - Nome das fotos centralizado abaixo de cada imagem
  - Efeitos visuais ao passar o mouse (hover com zoom e sombra)
  - Barra de busca funcional com ícone
  - Rodapé com informações de copyright

- ✅ **Visualização de Fotos**
  - Integração com API do Unsplash
  - 12 fotos de alta qualidade
  - Títulos descritivos para cada imagem
  - Layout em grid responsivo
  - Imagens otimizadas com lazy loading

- ✅ **Pesquisa por Palavras-chave**
  - Busca em tempo real (filtragem ao digitar)
  - Pesquisa pelo nome da foto ou categoria
  - Mensagem quando nenhuma foto é encontrada
  - Contador de resultados
  - Botão para limpar busca

### Funcionalidades Extras

- ✅ **Integração com API do Unsplash**
  - Fotos dinâmicas e sempre diferentes
  - 12 categorias diversificadas
  - Botão refresh para buscar novas fotos
  - Sistema de fallback automático
  - Nomes e autores reais das fotos

- ✅ **Responsividade Total**
  - Mobile First Design
  - Adaptação para tablets e desktops
  - Grid que se ajusta automaticamente (1-4 colunas)
  - Textos e elementos escaláveis

- ✅ **Experiência do Usuário (UX)**
  - Animações suaves e transições
  - Loading state durante carregamento
  - Feedback visual em todas as interações
  - Estado vazio com mensagem clara
  - Efeitos hover sofisticados
  - Tags de categoria visíveis no hover

- ✅ **Design Moderno**
  - Gradientes coloridos
  - Sombras e profundidade
  - Ícones modernos (Lucide React)
  - Tipografia legível e hierarquia visual
  - Esquema de cores harmônico

## 🚀 Tecnologias Utilizadas

### Core
- **React 18.x** - Biblioteca JavaScript para interfaces
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Biblioteca de ícones moderna
- **Unsplash API** - API pública de fotos de alta qualidade

### Recursos CSS
- Flexbox e Grid Layout
- Animations e Transitions
- Gradients
- Hover Effects
- Responsive Design (Mobile First)

### APIs e Fontes de Dados
- **Unsplash API** - Fotos profissionais e de alta resolução
- Sistema de fallback com fotos estáticas

## 📦 Estrutura do Projeto

```
galeria-fotos/
│
├── src/
│   ├── App.js               # Componente principal da galeria
│   ├── index.js             # Ponto de entrada
│   └── index.css            # Estilos globais e Tailwind
│
├── public/
│   ├── index.html           # HTML base
│   ├── favicon.ico          # Ícone da aplicação
│   └── ...
│
├── package.json             # Dependências e scripts
├── tailwind.config.js       # Configuração do Tailwind
├── postcss.config.js        # Configuração do PostCSS
└── README.md                # Documentação
```

## 🔧 Instalação e Execução

### Pré-requisitos

- Node.js 16.x ou superior
- npm ou yarn
- Conexão com internet (para API do Unsplash)

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/galeria-fotos.git
cd galeria-fotos
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute em modo de desenvolvimento**
```bash
npm start
```

A aplicação estará disponível em: `http://localhost:3000`

4. **Build para produção**
```bash
npm run build
```

## 🔑 Configuração da API do Unsplash

### Usando a API Key Incluída

A aplicação já vem configurada com uma API key do Unsplash funcionando. Ao executar `npm start`, as fotos serão carregadas automaticamente da API.

### Configurando sua Própria API Key (Opcional)

Se desejar usar sua própria chave:

1. **Obtenha uma chave gratuita:**
   - Acesse: https://unsplash.com/developers
   - Crie uma conta gratuita
   - Registre um novo aplicativo
   - Copie o "Access Key"

2. **Substitua no código:**

Abra `src/App.js` e localize a linha 27:

```javascript
// Linha 27
`https://api.unsplash.com/photos/random?query=${category}&count=1&client_id=SUA_CHAVE_AQUI`,
```

3. **Cole sua API Key** no lugar de `SUA_CHAVE_AQUI`

### Limites da API Gratuita

- **50 requisições por hora** para desenvolvimento
- **50.000 requisições por mês** para produção
- A aplicação possui sistema de fallback caso o limite seja atingido

## 📱 Responsividade

A aplicação foi desenvolvida com abordagem **Mobile First** e se adapta perfeitamente a:

- 📱 **Mobile** (< 640px): 1 coluna
- 📱 **Tablet** (640px - 1024px): 2 colunas
- 💻 **Desktop** (1024px - 1280px): 3 colunas
- 🖥️ **Large Desktop** (> 1280px): 4 colunas

## 🎨 Design e Interface

### Paleta de Cores
- **Primary**: Blue (600-700) - Botões e elementos interativos
- **Secondary**: Purple (600) - Gradientes no header
- **Accent**: Green (600-700) - Botão refresh
- **Background**: Slate (50-100) - Fundos suaves
- **Text**: Gray (700-800) - Textos principais

### Tipografia
- **Títulos**: Font-weight 700 (Bold)
- **Corpo**: Font-weight 400-600 (Regular-Semibold)
- **Tamanhos**: Sistema responsivo de 0.75rem a 3rem

### Efeitos Visuais
- **Hover em Cards**: 
  - Elevação (translate-y)
  - Sombra aumentada
  - Zoom na imagem (scale 1.1)
  - Overlay escuro
  - Tag de categoria aparece
  
- **Transições**: 300-500ms ease

## 🔍 Funcionalidades de Busca e Navegação

### Busca em Tempo Real

1. **Como Funciona**
   - Filtragem instantânea ao digitar
   - Não requer clicar no botão
   - Case-insensitive
   - Busca em títulos e categorias

2. **Critérios de Busca**
   - Pesquisa pelo nome da foto
   - Pesquisa por categoria
   - Busca parcial (encontra "praia" em "Praia Tropical")

3. **Feedback Visual**
   - Contador de resultados
   - Mensagem quando nenhuma foto é encontrada
   - Botão para limpar busca

### Botão Refresh 🔄

- Busca 12 novas fotos da API
- Fotos sempre diferentes
- Animação de loading
- Mantém a busca atual ativa

### Exemplo de Uso

```
Buscar: "montanha"
Resultados: 
- Mountain Landscape
- Snow-Capped Mountain

Clicar no Refresh 🔄
Nova busca com fotos diferentes!
```

## 📸 Categorias de Fotos

A galeria busca fotos de 12 categorias diferentes do Unsplash:

1. **Nature** - Natureza
2. **Landscape** - Paisagens
3. **City** - Cidades
4. **Beach** - Praias
5. **Mountain** - Montanhas
6. **Forest** - Florestas
7. **Sunset** - Pôr do Sol
8. **Ocean** - Oceano
9. **Desert** - Deserto
10. **Waterfall** - Cachoeiras
11. **Flowers** - Flores
12. **Night** - Noite


## 🧪 Testando a Aplicação

### Cenários de Teste

1. **Teste de API**
   - Execute `npm start`
   - Aguarde o carregamento das fotos
   - Clique no botão refresh
   - Verifique se novas fotos aparecem

2. **Teste de Busca**
   - Digite "nature" → Deve mostrar fotos de natureza
   - Digite "beach" → Deve mostrar praias
   - Digite "xyz123" → Deve mostrar mensagem "Nenhuma foto encontrada"

3. **Teste de Responsividade**
   - Redimensione o navegador
   - Verifique em diferentes dispositivos
   - Teste em modo retrato e paisagem

4. **Teste de Interatividade**
   - Passe o mouse sobre as fotos (deve fazer zoom)
   - Veja as tags de categoria aparecerem
   - Clique no botão de busca
   - Limpe a busca

## 💡 Destaques Técnicos

### Performance
- ✅ Lazy Loading de imagens
- ✅ Otimização de requisições à API
- ✅ Componentes otimizados
- ✅ CSS com Tailwind (purge em produção)
- ✅ Sistema de cache implícito do navegador

### Tratamento de Erros
- ✅ Fallback automático para fotos estáticas
- ✅ Mensagens de erro amigáveis
- ✅ Retry automático em falhas
- ✅ Loading states apropriados

### Acessibilidade
- ✅ Alt text em todas as imagens
- ✅ Labels ARIA apropriados
- ✅ Contraste adequado (WCAG AA)
- ✅ Estrutura HTML5 semântica
- ✅ Navegação por teclado

### Boas Práticas
- ✅ Componentização clara
- ✅ Hooks do React (useState, useEffect)
- ✅ Código limpo e comentado
- ✅ Nomes descritivos
- ✅ Separação de responsabilidades
- ✅ Async/Await para requisições

## 📊 Scripts Disponíveis

```bash
# Desenvolvimento
npm start          # Inicia servidor de desenvolvimento (porta 3000)

# Produção
npm run build      # Cria build otimizado para produção

# Testes
npm test           # Executa testes (se configurados)

# Eject (não recomendado)
npm run eject      # Ejeta configurações do Create React App
```

### Fotos não carregam

**Causas possíveis:**
- Sem conexão com internet
- Limite da API atingido (50 req/hora)
- API key inválida

**Solução:**
- Verifique sua conexão
- Aguarde uma hora para reset do limite
- A aplicação usará fotos de fallback automaticamente

### Tailwind não funciona

**Solução:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm start
```

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/NovaFuncionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/NovaFuncionalidade`)
5. Abra um Pull Request

### Diretrizes de Contribuição

- Mantenha o código limpo e comentado
- Siga os padrões de código existentes
- Teste suas alterações
- Atualize a documentação se necessário

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para o exercício de programação 2026/1


## 🙏 Agradecimentos

- [Unsplash](https://unsplash.com) - Pelas fotos de alta qualidade e API gratuita
- [Unsplash Developers](https://unsplash.com/developers) - Pela documentação completa
- [Lucide](https://lucide.dev) - Pelos ícones elegantes
- [Tailwind CSS](https://tailwindcss.com) - Pelo framework CSS
- [React](https://react.dev) - Pela biblioteca JavaScript
- [Create React App](https://create-react-app.dev) - Pelo boilerplate

## 📚 Recursos e Documentação

- [Documentação React](https://react.dev)
- [Documentação Tailwind CSS](https://tailwindcss.com/docs)
- [Unsplash API Docs](https://unsplash.com/documentation)
- [Lucide Icons](https://lucide.dev)
- [Create React App](https://create-react-app.dev)

## ✅ Checklist de Funcionalidades

### Requisitos Obrigatórios
- [x] Cabeçalho com título "Galeria de Fotos"
- [x] Grid de fotos responsivo
- [x] Nomes das fotos abaixo das imagens
- [x] Efeitos hover nas fotos
- [x] Barra de busca com ícone de lupa
- [x] Busca em tempo real
- [x] Filtro por nome da foto
- [x] Mensagem "Nenhuma foto encontrada"
- [x] Rodapé com copyright
- [x] Mínimo de 10 fotos
- [x] Responsividade completa

### Funcionalidades Extras
- [x] Integração com API pública (Unsplash)
- [x] Botão refresh para novas fotos
- [x] Loading states
- [x] Sistema de fallback
- [x] Tags de categoria
- [x] Nome dos autores
- [x] Animações e transições
- [x] Contador de resultados
- [x] Botão limpar busca

---

## 🎉 Status do Projeto

✅ **Versão 2.0** - Todos os requisitos implementados + API dinâmica

🎨 Design moderno e responsivo  
🔍 Busca em tempo real funcional  
📱 100% Mobile-friendly  
🔄 Fotos dinâmicas do Unsplash  
⚡ Sistema de fallback automático  

**Galeria de Fotos** - Explore, Busque, Descubra 🚀