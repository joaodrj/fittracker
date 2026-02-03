# 🔥 Guia de Configuração Firebase - FitTracker

## Por que usar Firebase?

✅ **Sincronização automática** entre todos os seus dispositivos  
✅ **Backup em nuvem** - nunca perca seus dados  
✅ **100% GRATUITO** - Firebase tem plano gratuito generoso  
✅ **Fácil de configurar** - 5 minutos  

---

## 📝 Passo a Passo (5 minutos)

### 1️⃣ Criar Conta no Firebase

1. Acesse: https://console.firebase.google.com
2. Faça login com sua conta Google
3. Clique em **"Criar um projeto"** ou **"Add project"**

### 2️⃣ Configurar o Projeto

1. **Nome do projeto**: escolha um nome (ex: "fittracker-meu-nome")
2. **Google Analytics**: pode DESATIVAR (não precisa)
3. Clique em **"Criar projeto"**
4. Aguarde ~30 segundos até o projeto ser criado

### 3️⃣ Criar Realtime Database

1. No menu lateral, clique em **"Realtime Database"**
2. Clique em **"Criar banco de dados"** ou **"Create database"**
3. **Localização**: escolha **"United States"** (mais rápido no BR)
4. **Regras de segurança**: escolha **"Modo de teste"** (começar em modo de teste)
   - ⚠️ **Importante**: Vamos configurar segurança depois
5. Clique em **"Ativar"**

### 4️⃣ Configurar Regras de Segurança (IMPORTANTE!)

1. Ainda na página do Realtime Database, clique na aba **"Regras"**
2. Substitua o conteúdo por este código:

```json
{
  "rules": {
    "fittracker": {
      ".read": true,
      ".write": true
    }
  }
}
```

3. Clique em **"Publicar"**

> ⚠️ **Atenção**: Estas regras permitem que qualquer pessoa leia/escreva seus dados. Para uso pessoal está OK, mas se quiser mais segurança, veja a seção "Segurança Avançada" no final deste guia.

### 5️⃣ Obter Credenciais

1. Clique no ícone de **engrenagem ⚙️** ao lado de "Visão geral do projeto"
2. Clique em **"Configurações do projeto"**
3. Role para baixo até **"Seus aplicativos"**
4. Clique no ícone **</>** (Web) para adicionar um app web
5. **Nome do app**: "FitTracker Web" (pode ser qualquer nome)
6. **NÃO** marque "Firebase Hosting"
7. Clique em **"Registrar app"**

### 6️⃣ Copiar Configurações

Você verá um código parecido com este:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "seu-projeto.firebaseapp.com",
  databaseURL: "https://seu-projeto-default-rtdb.firebaseio.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

**Você precisa apenas de 3 valores:**

1. ✅ **API Key** → `apiKey`
2. ✅ **Database URL** → `databaseURL`
3. ✅ **Project ID** → `projectId`

### 7️⃣ Configurar no FitTracker

1. Abra seu **FitTracker** no navegador
2. Vá em **Configurações** (último ícone do menu)
3. Role até **"Gerenciar Dados"**
4. Clique em **"Ativar Sincronização (Firebase)"**
5. Cole os 3 valores que você copiou:
   - **API Key**: cole o valor de `apiKey`
   - **Database URL**: cole o valor de `databaseURL`
   - **Project ID**: cole o valor de `projectId`
6. Clique em **"Salvar e Ativar"**

### 8️⃣ Pronto! 🎉

Se tudo deu certo, você verá:
- ✅ **"Sincronização ativa"** em verde
- Seus dados agora são salvos automaticamente no Firebase
- Você pode acessar de qualquer dispositivo!

---

## 🔍 Como Verificar se Está Funcionando

1. Acesse o Firebase Console: https://console.firebase.google.com
2. Abra seu projeto
3. Vá em **Realtime Database**
4. Você verá seus dados aparecendo em tempo real!

Estrutura esperada:
```
fittracker/
  └── user_main/
      ├── profile/
      ├── workouts/
      ├── nutrition/
      ├── weights/
      └── ...
```

---

## 📱 Sincronizar em Outro Dispositivo

1. Abra o FitTracker no outro celular/computador
2. Vá em **Configurações**
3. Configure o Firebase com **as mesmas credenciais**
4. Pronto! Os dados vão sincronizar automaticamente

---

## 🔐 Segurança Avançada (Opcional)

Se você quer proteger seus dados melhor, siga estes passos:

### Opção 1: Proteger com Senha Simples

Altere as regras do Realtime Database para:

```json
{
  "rules": {
    "fittracker": {
      "$user_id": {
        ".read": "auth != null || $user_id == 'user_main'",
        ".write": "auth != null || $user_id == 'user_main'"
      }
    }
  }
}
```

### Opção 2: Usar Chave Secreta

1. No Firebase Console, vá em **Configurações do Projeto**
2. Aba **"Service Accounts"**
3. Role até **"Database secrets"**
4. Anote sua secret key
5. Use-a como validação extra no seu código

---

## ❗ Solução de Problemas

### "Erro ao sincronizar"
- Verifique se copiou as credenciais corretamente
- Confirme que o Realtime Database está ativado
- Verifique as regras de segurança

### "Dados não aparecem"
- Aguarde alguns segundos (sincronização pode demorar 2-5s)
- Verifique sua conexão com internet
- Recarregue a página

### "Acesso negado"
- Suas regras de segurança estão muito restritivas
- Use as regras simples do passo 4 primeiro

---

## 💰 Custos

O plano **Spark (Gratuito)** do Firebase inclui:

- ✅ 1 GB de dados armazenados
- ✅ 10 GB de download/mês
- ✅ 100 conexões simultâneas

**Para o FitTracker**: você usaria menos de 1% desses limites. É **100% gratuito** para uso pessoal!

---

## 🆘 Precisa de Ajuda?

Problemas comuns:

1. **"FirebaseError: Permission denied"**
   - Suas regras estão bloqueando. Use as regras do Passo 4

2. **"Invalid API key"**
   - Copie novamente o `apiKey` do Firebase Console

3. **"Network error"**
   - Verifique conexão com internet
   - Firebase pode estar bloqueado na sua rede

---

## 📚 Recursos Úteis

- Firebase Console: https://console.firebase.google.com
- Documentação Firebase: https://firebase.google.com/docs
- Status Firebase: https://status.firebase.google.com

---

**Versão**: 1.0  
**Atualizado**: Fevereiro 2026  
**Compatível com**: FitTracker v1.0+
