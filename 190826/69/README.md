# Luxury Cars – App de exemplo (React Native + Expo)

Mini-app com 5 carros de luxo como objetos JS, imagens carregadas via URL
(Wikimedia Commons) e navegação entre lista e detalhes.

## Estrutura

```
App.js
src/
  data/
    cars.js              # array com os 5 objetos de carro
  components/
    CarCard.js            # card usado na listagem
  screens/
    CarListScreen.js      # FlatList com todos os carros
    CarDetailScreen.js    # tela de detalhes de 1 carro
```

## Como usar

Se você já rodou o `setup-react-native.sh`, seu projeto já tem
`@react-navigation/native` e `@react-navigation/native-stack` instalados,
e já criou as pastas `src/screens`, `src/components`, etc.

1. Copie os arquivos deste pacote para dentro do seu projeto Expo,
   substituindo o `App.js` e mesclando a pasta `src/`.

```bash
cp -r luxury-cars-app/src/* MeuApp/src/
cp luxury-cars-app/App.js MeuApp/App.js
```

2. Entre no projeto e rode:

```bash
cd MeuApp
npx expo start
```

## Sobre os dados e imagens

Cada carro é um objeto com esta forma:

```js
{
  id, brand, model, year, price,
  topSpeedKmh, horsepower, country,
  description, image
}
```

As imagens usam o serviço `Special:FilePath` do Wikimedia Commons, que
redireciona sempre para o arquivo original em alta resolução — funciona
direto no `<Image source={{ uri: ... }} />` do React Native, sem precisar
baixar nada localmente.

Carros incluídos: Ferrari LaFerrari, Lamborghini Aventador, Porsche 911
Carrera GTS (992), Rolls-Royce Phantom e Bentley Continental GT.

## Próximos passos possíveis

- Adicionar busca/filtro por marca
- Favoritar carros (usando AsyncStorage, já instalado no setup)
- Puxar dados de uma API real em vez de array estático (`src/services`)
