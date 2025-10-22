const Visitor = require('../model/visiteur');

exports.createUser = async (data) => {
  const existingUser = await Visitor.findOne({ email: data.email });
  if (existingUser) {
    throw new Error('email existe déja');
  }
  return await Visitor.create(data);
};

exports.getUsers = async () => {
  return await Visitor.find();
};

exports.getUserById = async (id) => {
  return await Visitor.findById(id);
};

exports.updateUser = async (id, data) => {
  return await Visitor.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteUser = async (id) => {
  return await Visitor.findByIdAndDelete(id);
};

exports.getUserByEmail = async (email) => {
  return await Visitor.findOne({ email });
};