const getAboutInfo = require("../services/aboutService");

const aboutController = (req, res) => {
  const aboutInfo = getAboutInfo();

  res.json(aboutInfo);
};

module.exports = aboutController;