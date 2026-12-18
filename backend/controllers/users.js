const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user');

const JWT_SECRET = process.env.JWT_SECRET || 'some-secret-key';

const ERROR_CODE = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

const handlerError = () => {
  const error = new Error('Usuario no encontrado');
  error.name = 'NotFoundError';
  throw error;
};

const getUsers = (req, res) => {
  User.find({})
    .then((users) => res.send(users))
    .catch(() => res
      .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
      .send({ message: 'Error interno del servidor' }));
};

const getCurrentUser = (req, res) => {
  User.findById(req.user._id)
    .select('-password')
    .orFail(() => handlerError())
    .then((user) => res.send(user))
    .catch((err) => {
      if (err.name === 'NotFoundError') {
        res.status(ERROR_CODE.NOT_FOUND).send({ message: err.message });
      } else {
        res
          .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
          .send({ message: 'Error interno del servidor' });
      }
    });
};

const getUser = (req, res) => {
  User.findById(req.params.userId)
    .orFail(() => handlerError())
    .then((user) => {
      res.status(200).send(user);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(ERROR_CODE.BAD_REQUEST).send({ message: err.message });
      } else if (err.name === 'NotFoundError') {
        res.status(ERROR_CODE.NOT_FOUND).send({ message: err.message });
      } else {
        res
          .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
          .send({ message: 'Error interno del servidor' });
      }
    });
};

const createUser = (req, res) => {
  const {
    name,
    about,
    avatar,
    email,
    password,
  } = req.body;

  if (typeof password !== 'string' || password.length === 0) {
    return res
      .status(ERROR_CODE.BAD_REQUEST)
      .send({ message: 'La contraseña es obligatoria.' });
  }

  return bcrypt.hash(password, 10)
    .then((hashedPassword) => User.create({
      name,
      about,
      avatar,
      email,
      password: hashedPassword,
    }))
    .then((user) => {
      const userResponse = user.toObject();
      delete userResponse.password;
      return res.send(userResponse);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(ERROR_CODE.BAD_REQUEST).send({ message: err.message });
      } else {
        res
          .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
          .send({ message: 'Error interno del servidor' });
      }
    });
};

const login = (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res
      .status(ERROR_CODE.UNAUTHORIZED)
      .send({ message: 'Correo electrónico o contraseña incorrectos.' });
  }

  return User.findOne({ email })
    .select('+password')
    .then((user) => {
      if (!user) return null;
      return bcrypt.compare(password, user.password)
        .then((isPasswordValid) => (isPasswordValid ? user : null));
    })
    .then((user) => {
      if (!user) {
        return res
          .status(ERROR_CODE.UNAUTHORIZED)
          .send({ message: 'Correo electrónico o contraseña incorrectos.' });
      }

      const token = jwt.sign(
        { _id: user._id },
        JWT_SECRET,
        { expiresIn: '7d' },
      );
      return res.send({ token });
    })
    .catch(() => res
      .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
      .send({ message: 'Error interno del servidor' }));
};

const updateUser = (req, res) => {
  User.findByIdAndUpdate(req.user._id, req.body, {
    new: true,
    runValidators: true,
  })
    .orFail(() => handlerError())
    .then((user) => {
      res.send(user);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(ERROR_CODE.BAD_REQUEST).send({ message: err.message });
      } else if (err.name === 'NotFoundError') {
        res.status(ERROR_CODE.NOT_FOUND).send({ message: err.message });
      } else {
        res
          .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
          .send({ message: 'Error interno del servidor' });
      }
    });
};

const updateAvatar = (req, res) => {
  User.findByIdAndUpdate(
    req.user._id,
    { avatar: req.body.avatar },
    { new: true, runValidators: true },
  )
    .orFail(() => handlerError())
    .then((user) => {
      res.send(user);
    })
    .catch((err) => {
      if (err.name === 'ValidationError') {
        res.status(ERROR_CODE.BAD_REQUEST).send({ message: err.message });
      } else if (err.name === 'NotFoundError') {
        res.status(ERROR_CODE.NOT_FOUND).send({ message: err.message });
      } else {
        res
          .status(ERROR_CODE.INTERNAL_SERVER_ERROR)
          .send({ message: 'Error interno del servidor' });
      }
    });
};

module.exports = {
  getUsers,
  getCurrentUser,
  getUser,
  createUser,
  login,
  updateUser,
  updateAvatar,
};
