const Visitor = require("../model/visiteur");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.getAllVisiteurs = async (req, res) => {
  try {
    const visiteurs = await Visitor.find({}, '-password');
    res.json(visiteurs);
  } catch (error) {
    res.status(500).json({ error: 'erreur serveur' });
  }
};

exports.register = async (req, res) => {
  try {
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res.status(400).json({ message: 'email, username et mot de passe requis' });
    }
    const existingVisitor = await Visitor.findOne({ email });
    if (existingVisitor) {
      return res.status(400).json({ message: 'l email est déjà utilisé' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const visitor = new Visitor({ email, password: hashedPassword, username, role: 'visiteur' });
    await visitor.save();
    const visitorObj = visitor.toObject();
    delete visitorObj.password;
    res.status(201).json(visitorObj);
  } catch (err) {
    res.status(500).json({ message: 'erreur serveur' });
  }
};

exports.createAdmin = async (req, res) => {
  try {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Seul un administrateur peut créer un autre administrateur.' });
    }
    const { email, password, username } = req.body;
    if (!email || !password || !username) {
      return res.status(400).json({ message: 'email, username et mot de passe requis' });
    }
    const existingVisitor = await Visitor.findOne({ email });
    if (existingVisitor) {
      return res.status(400).json({ message: 'l email est déjà utilisé' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const visitor = new Visitor({ email, password: hashedPassword, username, role: 'admin' });
    await visitor.save();
    const visitorObj = visitor.toObject();
    delete visitorObj.password;
    res.status(201).json(visitorObj);
  } catch (err) {
    res.status(500).json({ message: 'erreur serveur' });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email et mot de passe requis' });
    }
    const visitor = await Visitor.findOne({ email });
    if (!visitor) {
      return res.status(401).json({ message: 'Identifiants pas valides' });
    }
    const valid = await bcrypt.compare(password, visitor.password);
    if (!valid) {
      return res.status(401).json({ message: 'Identifiants pas valides' });
    }
    const token = jwt.sign({ userId: visitor._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: 'erreur serveur.' });
  }
};

exports.getVisiteurById = async (req, res) => {
  try {
    const visiteur = await Visitor.findById(req.params.id);
    if (!visiteur) {
      return res.status(404).json({ message: 'visiteur existe pas' });
    }
    res.json(visiteur);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateVisiteur = async (req, res) => {
  try {
    const visiteur = await Visitor.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!visiteur) {
      return res.status(404).json({ message: 'visiteur existe pas' });
    }
    res.json(visiteur);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteVisiteur = async (req, res) => {
  try {
    const visiteur = await Visitor.findByIdAndDelete(req.params.id);
    if (!visiteur) {
      return res.status(404).json({ message: 'visiteur existe pas' });
    }
    res.json({ message: 'visiteur supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getVisiteurByEmail = async (req, res) => {
  try {
    const visiteur = await Visitor.findOne({ email: req.body.email });
    if (!visiteur) {
      return res.status(404).json({ message: 'Visiteur not found' });
    }
    res.json(visiteur);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
