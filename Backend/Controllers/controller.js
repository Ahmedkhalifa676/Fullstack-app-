const getUsers = (req, res) => {
    res.status(200).json({ message: "هنا هترجع بيانات المستخدمين من الداتابيز" });
};

module.exports = { getUsers };