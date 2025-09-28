const Application = require("../models/Application");

const createApplication = async (req, res) => {
  try {
    const { fullName, phoneNumber, problemDescription } = req.body;

    console.log("Полученные данные:", req.body);

    const newApplication = new Application({
      fullName,
      phoneNumber,
      problemDescription,
      createdAt: new Date(),
    });

    await newApplication.save();

    res
      .status(201)
      .json({ message: "Заявка успешно создана", application: newApplication });
  } catch (error) {
    res.status(500).json({ message: "Ошибка при создании заявки" });
  }
};

const getApplications = async (req, res) => {
  try {
    const applications = await Application.find();
    res.status(200).json(applications);
  } catch (error) {
    res.status(500).json({ message: "Ошибка при получении заявок" });
  }
};

module.exports = {
  createApplication,
  getApplications,
};
