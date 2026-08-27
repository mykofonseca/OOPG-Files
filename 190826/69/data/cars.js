// =========================================================
// data/cars.js
// =========================================================
// Sample data: 5 luxury car objects.
// Images come from Wikimedia Commons via the "Special:FilePath"
// redirect, which always points to the current full-res file.
// =========================================================

const cars = [
  {
    id: '1',
    brand: 'Ferrari',
    model: 'LaFerrari',
    year: 2015,
    price: 1420000,
    topSpeedKmh: 350,
    horsepower: 950,
    country: 'Italy',
    description:
      'A hybrid hypercar built as the flagship of the Ferrari lineup, combining a V12 engine with an electric motor (HY-KERS system).',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/File:2015_Ferrari_LaFerrari.jpg',
  },
  {
    id: '2',
    brand: 'Lamborghini',
    model: 'Aventador',
    year: 2021,
    price: 517770,
    topSpeedKmh: 350,
    horsepower: 730,
    country: 'Italy',
    description:
      'Lamborghini\'s V12 flagship, known for its aggressive design, scissor doors, and naturally aspirated engine.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/File:Lamborghini_Aventador.jpg',
  },
  {
    id: '3',
    brand: 'Porsche',
    model: '911 Carrera GTS (992)',
    year: 2022,
    price: 108500,
    topSpeedKmh: 312,
    horsepower: 473,
    country: 'Germany',
    description:
      'The latest generation of Porsche\'s iconic sports car, balancing everyday usability with track-ready performance.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/File:Porsche_911_(992)_Carrera_GTS.jpg',
  },
  {
    id: '4',
    brand: 'Rolls-Royce',
    model: 'Phantom',
    year: 2020,
    price: 460000,
    topSpeedKmh: 250,
    horsepower: 563,
    country: 'United Kingdom',
    description:
      'The pinnacle of luxury motoring — a hand-built flagship sedan known for its silence, comfort, and bespoke craftsmanship.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/File:Rolls-royce_phantom.jpg',
  },
  {
    id: '5',
    brand: 'Bentley',
    model: 'Continental GT',
    year: 2019,
    price: 202500,
    topSpeedKmh: 333,
    horsepower: 626,
    country: 'United Kingdom',
    description:
      'A grand tourer that blends British craftsmanship with serious performance, offered as a coupe or convertible.',
    image:
      'https://commons.wikimedia.org/wiki/Special:FilePath/File:Bentley-Continental-GT.jpg',
  },
];

export default cars;
