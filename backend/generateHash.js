import bcrypt from 'bcryptjs';

const password = 'Test4567';
const hash = await bcrypt.hash(password, 10);

console.log(hash);
