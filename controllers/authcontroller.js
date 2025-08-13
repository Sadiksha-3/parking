const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('./models/usermodel');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const existingUser = await User.findByEmail(email);
  if (existingUser) return res.status(400).json({ message: 'Email already exists' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.createUser(name, email, hashed);
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

  res.status(201).json({ user, token });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findByEmail(email);
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);
  res.json({ user: { id: user.id, name: user.name, email: user.email }, token });
};

