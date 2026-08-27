# Guia Básico – Criando um Projeto React Native

## 1. Pré-requisitos

- **Node.js** (LTS recomendado) instalado
- **npm** ou **yarn**
- **Git** instalado
- Editor de código (VS Code recomendado)

Para rodar em emulador/dispositivo:
- **Android**: Android Studio + SDK configurado
- **iOS** (apenas macOS): Xcode instalado

Verifique se está tudo certo com:

```bash
npx react-native doctor
```

---

## 2. Criando o projeto

Existem duas abordagens principais: **Expo** (mais simples, ótimo para começar) ou **React Native CLI** (acesso total a código nativo).

### Opção A – Usando Expo (recomendado para iniciantes)

```bash
npx create-expo-app MeuApp
cd MeuApp
npx expo start
```

Isso abre o Metro Bundler; você pode escanear o QR code com o app **Expo Go** no celular ou rodar em emulador.

### Opção B – Usando React Native CLI

```bash
npx @react-native-community/cli init MeuApp
cd MeuApp
```

Para rodar:

```bash
npx react-native run-android
# ou
npx react-native run-ios
```

---

## 3. Estrutura básica do projeto

```
MeuApp/
├── App.js              # Componente raiz
├── package.json        # Dependências e scripts
├── android/             # Código nativo Android (CLI)
├── ios/                 # Código nativo iOS (CLI)
└── assets/              # Imagens, fontes, etc.
```

---

## 4. Exemplo de componente básico

```jsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Olá, React Native!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
```

---

## 5. Comandos úteis

| Comando | Descrição |
|---|---|
| `npx expo start` | Inicia o servidor de desenvolvimento (Expo) |
| `npx react-native start` | Inicia o Metro Bundler (CLI) |
| `npx react-native run-android` | Roda no Android |
| `npx react-native run-ios` | Roda no iOS |
| `npm install <pacote>` | Instala uma dependência |

---

## 6. Bibliotecas comuns

- **React Navigation** – navegação entre telas (`@react-navigation/native`)
- **Axios** – requisições HTTP
- **AsyncStorage** – armazenamento local
- **NativeWind / Styled Components** – estilização

---

## 7. Próximos passos

1. Aprender navegação com React Navigation
2. Consumir APIs REST
3. Gerenciar estado global (Context API, Redux ou Zustand)
4. Testar em dispositivo físico
5. Gerar build de produção (`eas build` no Expo ou Gradle/Xcode no CLI)

---

### Referências
- [Documentação oficial React Native](https://reactnative.dev/)
- [Documentação Expo](https://docs.expo.dev/)
