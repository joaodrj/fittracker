# FitTracker - Controle de Treino e Alimentação

Aplicação web completa e funcional para controle de treino de musculação e alimentação, desenvolvida especialmente para uso mobile.

## ✨ **NOVIDADES v1.1**

- 🔥 **Sincronização Firebase**: Salve seus dados na nuvem e acesse de qualquer dispositivo
- ⭐ **Alimentos Personalizados**: Adicione seus próprios alimentos ao banco de dados
- 🔄 **Backup automático**: Nunca perca seu progresso

## 🎯 Características Principais

- **Sincronização em nuvem** - Dados salvos no Firebase (opcional)
- **100% offline** - Funciona sem internet, sincroniza quando conecta
- **PWA ready** - Pode ser instalado no celular como app
- **Mobile-first** - Interface otimizada para uso no celular
- **Zero dependências** - Funciona direto no navegador
- **Dados persistentes** - Histórico completo de treinos, alimentação e progresso

## 📱 Funcionalidades

### Dashboard
- Resumo diário (treino, calorias, água)
- Contador de sequência (streak) de dias treinando
- Visualização rápida de progresso
- Peso atual vs meta

### Treino
- Ficha automaticamente gerada baseada na fase (emagrecimento ou hipertrofia)
- Periodização de 4 semanas
- Exercícios adaptados às suas limitações (sem agachamento/corrida)
- Histórico completo de treinos
- Registro de cargas

### Alimentação
- 4 refeições diárias
- Banco de alimentos pré-cadastrados
- **NOVO: Adicione seus próprios alimentos personalizados**
- Cálculo automático de calorias
- Meta: 1.900 kcal/dia
- Resumo semanal visual

### Controle de Água
- Meta: 8 copos/dia (2 litros)
- Contador simples com botões +/-

### Progresso
- Gráfico de evolução de peso
- Gráfico de medidas corporais
- Galeria de fotos de progresso
- Sistema de conquistas/badges
- Previsão de quando atingir a meta

### Configurações
- Editar perfil (idade, altura, peso, meta)
- Ajustar fase de treino
- Alterar frequência semanal
- **NOVO: Configurar sincronização Firebase**
- **NOVO: Gerenciar alimentos personalizados**
- Exportar dados em JSON
- Limpar todos os dados

## 🔥 Configurar Sincronização (Firebase)

Para nunca perder seus dados e poder acessar de qualquer dispositivo:

### Rápido (5 minutos)
1. Acesse [Firebase Console](https://console.firebase.google.com)
2. Crie um projeto gratuito
3. Ative o Realtime Database
4. No FitTracker, vá em **Configurações → Ativar Sincronização**
5. Cole as credenciais do Firebase

### Detalhado
Leia o arquivo **FIREBASE_SETUP.md** para instruções completas passo a passo.

**Benefícios:**
- ✅ Backup automático em nuvem
- ✅ Sincronização entre dispositivos
- ✅ Gratuito para uso pessoal
- ✅ Nunca perca seus dados

## 🚀 Como Usar

### Instalação
1. Faça download de todos os arquivos
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. No celular: adicione à tela inicial para usar como app

### Primeiro Acesso
- A aplicação já vem com dados iniciais configurados
- Seu perfil está pré-configurado conforme especificações
- Banco de alimentos já está populado
- Ficha de treino gerada automaticamente

### Uso Diário

**Marcar Treino:**
1. Acesse o Dashboard
2. Clique em "Marcar Treino"
3. Pronto! Seu streak será atualizado

**Adicionar Alimentos:**
1. Vá em Alimentação
2. Escolha a refeição
3. Clique em "+ Adicionar"
4. Selecione alimento, quantidade e unidade
5. Confirme

**Registrar Água:**
- No Dashboard, use os botões +/- no card de Água

**Registrar Peso:**
1. Vá em Progresso
2. Clique em "Registrar Peso"
3. Digite o peso e data
4. Salvar

**Ver Evolução:**
- Acesse a seção Progresso para ver gráficos e conquistas

## 📊 Estrutura de Dados

Todos os dados são salvos no localStorage do navegador em formato JSON:

```javascript
{
  profile: {
    age: 32,
    height: 175,
    weight: 79.4,
    goalWeight: 75,
    phase: 'fat-loss',
    frequency: 3
  },
  workouts: [],
  nutrition: [],
  measurements: [],
  weights: [],
  achievements: [],
  photos: []
}
```

## 🎨 Personalização

### Alterar Meta de Calorias
Edite a constante no arquivo `app.js`:
```javascript
settings: {
    dailyCalories: 1900  // Altere aqui
}
```

### Adicionar Novos Alimentos
Edite o objeto `FOOD_DATABASE` em `app.js`:
```javascript
'nome_do_alimento': { 
    name: 'Nome Exibido', 
    calories: 100, 
    units: ['unidade', 'g'], 
    unitCalories: { 'unidade': 100, 'g': 1.0 } 
}
```

### Modificar Ficha de Treino
Edite o objeto `EXERCISES` em `app.js` para customizar exercícios, séries e repetições.

## 🍽️ Adicionar Alimentos Personalizados

Agora você pode adicionar seus próprios alimentos!

1. Vá em **Configurações**
2. Role até **"Meus Alimentos"**
3. Preencha:
   - Nome do alimento (ex: "Whey Protein")
   - Calorias por porção (ex: 120)
   - Unidades (ex: "scoop, g")
4. Clique em **"Adicionar Alimento"**

Seus alimentos aparecem com ⭐ no topo da lista quando for adicionar nas refeições!

**Exemplos de alimentos para adicionar:**
- Suplementos (whey, creatina, etc)
- Alimentos específicos da sua dieta
- Receitas caseiras
- Lanches favoritos

## 💾 Backup e Restauração

### Opção 1: Firebase (Recomendado)
Configure uma vez e esqueça - backup automático!

### Opção 2: Exportar Dados Manualmente
1. Vá em Configurações
2. Clique em "Exportar Dados (JSON)"
3. Arquivo será baixado automaticamente
4. Guarde no Google Drive, Dropbox, etc.

### Restaurar Backup Manual
- Abra o console do navegador (F12)
- Execute: `localStorage.setItem('fittracker_data', 'COLE_SEU_JSON_AQUI')`
- Recarregue a página

## 🏆 Sistema de Conquistas

- **Primeira Semana**: 7 dias consecutivos treinando
- **10 Treinos**: 10 treinos realizados
- **1 Mês**: 30 dias de consistência
- **Meta de Peso**: Atingir o peso meta

## 📈 Periodização Automática

A ficha muda automaticamente após 4 semanas. Você também pode mudar manualmente em Configurações.

**Fases disponíveis:**
- **Emagrecimento**: Alto volume (12-15 reps), descanso curto
- **Hipertrofia**: Alta intensidade (6-8 reps), descanso maior

## 🔧 Tecnologias Utilizadas

- HTML5
- CSS3 (Design System customizado)
- JavaScript Vanilla (sem frameworks)
- Chart.js (gráficos)
- LocalStorage API
- **Firebase Realtime Database** (sincronização em nuvem)
- PWA (Progressive Web App)

## 📱 Compatibilidade

- ✅ Chrome/Edge (Desktop e Mobile)
- ✅ Safari (iOS)
- ✅ Firefox
- ✅ Samsung Internet

## 🐛 Solução de Problemas

**Dados não aparecem:**
- Verifique se o localStorage está habilitado
- Tente limpar cache e recarregar

**Sincronização não funciona:**
- Verifique conexão com internet
- Confirme que configurou Firebase corretamente
- Leia o arquivo FIREBASE_SETUP.md

**Gráficos não carregam:**
- Verifique conexão com internet (Chart.js é carregado via CDN)
- Adicione alguns registros de peso/medidas primeiro

**App não instala no celular:**
- Use HTTPS ou localhost
- Certifique-se que o manifest.json está acessível

## 📝 Notas Importantes

- **Privacidade**: Com Firebase, dados ficam na sua conta Google (100% privados)
- **Sem Firebase**: Dados ficam apenas no navegador local
- **Backup**: Configure Firebase OU faça backup manual exportando JSON
- **Calorias**: Valores são aproximados, consulte nutricionista para precisão
- **Treino**: Ficha é genérica, consulte educador físico para personalização

## 🔜 Melhorias Futuras

- [x] Sincronização em nuvem (Firebase) ✅
- [x] Alimentos personalizados ✅
- [ ] Autenticação com Google
- [ ] Notificações push para lembrete de treino
- [ ] Scanner de código de barras para alimentos
- [ ] Calculadora de IMC e BF%
- [ ] Integração com wearables
- [ ] Modo escuro
- [ ] Compartilhar progresso nas redes sociais

## 📄 Licença

Projeto de código aberto para uso pessoal.

## 👤 Desenvolvido para

Usuário específico com perfil e necessidades customizadas:
- Homem, 32 anos, 1,75m, 79,4kg
- Meta: 75kg
- Limitações: joelho e ombro
- Frequência: 3x/semana inicialmente

---

**Versão**: 1.1.0  
**Data**: Fevereiro 2026  
**Desenvolvido por**: Claude AI

## 📦 Arquivos Incluídos

- `index.html` - Estrutura da aplicação
- `style.css` - Estilos e design
- `app.js` - Lógica completa (~1200 linhas)
- `manifest.json` - Configuração PWA
- `README.md` - Este arquivo
- `FIREBASE_SETUP.md` - Guia completo de configuração Firebase
