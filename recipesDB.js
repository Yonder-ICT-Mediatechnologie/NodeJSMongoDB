const { MongoClient } = require('mongodb');

async function run() {
  const client = new MongoClient('mongodb://127.0.0.1:27017');

  try {
    await client.connect();
    const db = client.db('recepten');
    const collection = db.collection('recepten');

    const data = [
      {
        _id: 1,
        naam: 'Pannenkoeken',
        ingredienten: [
          { ingredient: 'Bloem', hoeveelheid: '250 g' },
          { ingredient: 'Melk', hoeveelheid: '500 ml' },
          { ingredient: 'Ei', hoeveelheid: '2 stuks' }
        ]
      },
      {
        _id: 2,
        naam: 'Tomatensoep',
        ingredienten: [
          { ingredient: 'Tomaat', hoeveelheid: '6 stuks' },
          { ingredient: 'Water', hoeveelheid: '1 liter' }
        ]
      }
    ];

    await collection.insertMany(data);
    console.log("Done");
  } finally {
    await client.close();
  }
}

run();
