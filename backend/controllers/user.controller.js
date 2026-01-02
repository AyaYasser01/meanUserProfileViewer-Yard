const User = require('../models/user.model');

exports.getUsers = async (req, res) => {
  let users = await User.find();

  if (users.length === 0) {
    await User.insertMany([
      { name: 'Aya', email: 'aya@mail.com', bio: 'Frontend Dev' },
      { name: 'Sara', email: 'sara@mail.com', bio: 'Backend Dev' },
    ]);
  }

  res.json(await User.find());
};
