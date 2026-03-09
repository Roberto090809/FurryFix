const bcrypt = require('bcryptjs');

async function genHash() {
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);
  console.log('Hash para admin123:');
  console.log(hash);
}

genHash();
