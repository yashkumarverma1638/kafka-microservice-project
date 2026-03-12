const User = require("../models/User");
const producer = require("../config/kafka");

exports.registerUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    await producer.connect();

    await producer.send({
      topic: "user-created",
      messages: [{ value: JSON.stringify(user) }],
    });

    res.json({
      message: "User created",
      user,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
