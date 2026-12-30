const cdn = 'https://d8j0ntlcm91z4.cloudfront.net/user_3MISz8wrnMecKoC3Gvu0ygP5u5m/';

export const heroPhoto = cdn + 'hf_20261230_191658_d5d87354-e03b-4ca4-9a97-ac2a773e607c.37684fb6dfc7a1b9b826bf80365e8d2d44dcb51b565e04ecf3d54d653ede19e9.png';

export const products = [
  { id: 1, name: 'Wireless Headphones', price: 699, category: 'Electronics', photo: cdn + 'hf_20261230_191659_d57b0e10-ecb6-4448-a960-e5637b0fa2b2.3a6d062b776726f55fd2cd2d216883d3db1b9233e0e0585e05b3742b923d4aa0.png' },
  { id: 2, name: 'Smart Watch', price: 1199, category: 'Electronics', photo: cdn + 'hf_20261230_191700_b49c6557-c645-43b4-b51a-2c05e92193c3.5dd1df5e852d47d4314c2b04c9a02c5d528251db9526ffa35656baecd63a0777.png' },
  { id: 3, name: 'Running Shoes', price: 899, category: 'Fashion', photo: cdn + 'hf_20261230_191701_aec11faa-5d76-49a8-b703-4f10d12b5874.e645076f63751e16d2416f007d51719ea6c3085558426be879d2c1324c908c19.png' },
  { id: 4, name: 'Travel Backpack', price: 549, category: 'Accessories', photo: cdn + 'hf_20261230_191703_2f5a6838-5546-4bbb-a6d7-ac4285c0b4aa.2b61e9e47dbec207407111a668019bb236c29f2fc9fa8f3132e5f1009fec05db.png' },
  { id: 5, name: 'Coffee Maker', price: 799, category: 'Home', photo: cdn + 'hf_20261230_191704_06fb7831-ece3-49a2-a6ab-83a5a5e832c6.107be79cbd463cd8f8d010f2c1376aa9d7fc13ede0275c3826235538593992e7.png' },
  { id: 6, name: 'Desk Lamp', price: 349, category: 'Home', photo: cdn + 'hf_20261230_191705_b16f0e6d-d94b-4ab5-b310-7610a17a93d7.a960b15c303c7f149d3c942de6e79fdf64c4e51783c369378ffbda04736a21b7.png' }
];

export const MAX_QTY = 20;

// Written by hand so the server and every browser print the same thing: R 1 199
export const money = n => 'R\u00a0' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
