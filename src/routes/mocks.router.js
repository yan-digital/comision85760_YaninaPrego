import { generateUserMock } from "../mocks/users.mock.js";

router.get("/mockingusers", (req, res) => {
  const users = generateUserMock(50);
  res.status(200).json({
    status: "success",
    payload: users,
  });
});
