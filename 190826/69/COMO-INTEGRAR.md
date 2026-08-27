# Luxury Cars – versão Expo Router

Seu projeto (o do print) já veio com **Expo Router** (rotas por arquivo,
pasta `app/`), então os arquivos antigos (`App.js`, `CarListScreen.js`,
etc que você copiou na raiz) **não são usados** — pode deletá-los.

## O que copiar

```
data/cars.js                  ->  para dentro de MeuApp/data/cars.js
components/CarCard.js         ->  para dentro de MeuApp/components/CarCard.js
app/(tabs)/cars.jsx           ->  para dentro de MeuApp/app/(tabs)/cars.jsx
app/car/[id].jsx              ->  para dentro de MeuApp/app/car/[id].jsx
```

Comandos (rode a partir de onde estão as duas pastas):

```bash
cp -r data components app car -t caminho/do/seu/projeto/69/   # ajuste o caminho
```

Ou, se preferir, arraste os arquivos manualmente pelo VS Code /
Claude Code para as pastas correspondentes dentro do seu projeto
(`69/data/`, `69/components/`, `69/app/(tabs)/`, `69/app/car/`).

## Passo extra: registrar a aba "Cars"

Abra `app/(tabs)/_layout.tsx` (ou `.jsx`) no seu projeto — é o arquivo
que define as abas (Home, Explore...). Ele deve ter algo parecido com:

```tsx
<Tabs>
  <Tabs.Screen name="index" options={{ title: 'Home', ... }} />
  <Tabs.Screen name="explore" options={{ title: 'Explore', ... }} />
</Tabs>
```

Adicione uma nova linha para a aba de carros:

```tsx
<Tabs.Screen name="cars" options={{ title: 'Cars' }} />
```

## Limpando os arquivos antigos (opcional)

Como esse projeto usa Expo Router, estes arquivos na raiz não fazem
mais nada e podem ser removidos com segurança:

```bash
rm App.js CarCard.js CarListScreen.js CarDetailScreen.js cars.js
```

(Os equivalentes corretos agora vivem dentro de `data/`, `components/`
e `app/`.)

## Depois disso

```bash
npx expo start
```

Abra a aba **Cars** — vai aparecer a lista dos 5 carros. Tocar em um
carro leva para `/car/[id]`, com os detalhes completos.
