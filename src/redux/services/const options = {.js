const options = {
  method: 'GET',
  headers: {
    'x-rapidapi-key': 'fc50d66a61mshe64b990327c4254p1817fejsn2600c8cd96e7',
    'x-rapidapi-host': 'shazam-core.p.rapidapi.com'
  }
};

fetch('https://shazam-core.p.rapidapi.com/v1/charts/world?country_code=DZ', options)
  .then(response => response.json())
  .then(response => console.log(response))
  .catch(err => console.error(err));