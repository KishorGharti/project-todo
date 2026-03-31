
export const dashboardController = (req, res) => {

  res.status(200).json({
    message: `Welcome! Your user ID is ${req.user.userId}`
  });
};