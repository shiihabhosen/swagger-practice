const exprss = require("express");
const router = exprss.Router();

/**
 * @swagger
 * /registration:
 *   post:
 *     summary: User registration
 *     description: Register a new user with username, email, password, phone, address.
 *     responses:
 *       200:
 *         description: Registration successfully
 *       400:
 *         description: Bad request
 * 
 */
router.post("/registration", (req, res) => {
  const { username, email, password, phone, address } = req.body;
  console.log(req.body);
});

module.exports = router;
