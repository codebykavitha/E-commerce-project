const pool = require("../config/db");
const { v4: uuidv4 } = require("uuid");

// CREATE GROUP CART
exports.createGroup = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const [result] = await pool.query(
      "INSERT INTO group_carts (owner_id, title) VALUES (?, ?)",
      [ownerId, "My Group Cart"]
    );

    const groupId = result.insertId;

    await pool.query(
      "INSERT INTO group_members (group_id, user_id, role) VALUES (?, ?, 'owner')",
      [groupId, ownerId]
    );

    const token = uuidv4();

    await pool.query(
      "INSERT INTO group_invitations (group_id, token, inviter_id, expires_at) VALUES (?, ?, ?, NOW() + INTERVAL 7 DAY)",
      [groupId, token, ownerId]
    );

    res.json({ groupId, inviteToken: token });
  } catch (err) {
    console.error("🔥 ERROR IN createGroup:", err);
    return res.status(500).json({ error: "Group Cart Creation Failed", message: err.message });
  }
};




// INVITE MEMBER
exports.inviteMember = async (req, res) => {
  const { groupId } = req.params;
  const token = uuidv4();

  await pool.query(
    "INSERT INTO group_invitations (group_id, token, inviter_id, expires_at) VALUES (?, ?, ?, NOW() + INTERVAL 7 DAY)",
    [groupId, token, req.user.id]
  );

  res.json({
    link: `${process.env.FRONTEND_URL}/join-group?token=${token}`,
  });
};



// JOIN GROUP
exports.joinGroup = async (req, res) => {
  const { token } = req.body;

  const userId = req.user.id;

  const [inv] = await pool.query(
    "SELECT * FROM group_invitations WHERE token=? AND used=0 AND expires_at > NOW()",
    [token]
  );

  if (!inv.length) return res.status(400).json({ error: "Invalid or expired token" });

  const groupId = inv[0].group_id;

  await pool.query(
    "INSERT IGNORE INTO group_members (group_id, user_id) VALUES (?, ?)",
    [groupId, userId]
  );

  await pool.query("UPDATE group_invitations SET used=1 WHERE token=?", [token]);

  res.json({ joined: true, groupId });
};



// ADD ITEM TO GROUP CART
exports.addItem = async (req, res) => {
  const { groupId } = req.params;
  const { product_id, name, price, qty } = req.body;

  await pool.query(
    "INSERT INTO group_cart_items (group_id, product_id, name, price, qty, added_by) VALUES (?, ?, ?, ?, ?, ?)",
    [groupId, product_id, name, price, qty, req.user.id]
  );

  res.json({ added: true });
};



// GET FULL GROUP CART (items + members)
exports.getGroupCart = async (req, res) => {
  const { groupId } = req.params;

  const [items] = await pool.query(
    "SELECT * FROM group_cart_items WHERE group_id=?",
    [groupId]
  );

  const [members] = await pool.query(
    "SELECT gm.user_id, u.name FROM group_members gm JOIN users u ON u.id = gm.user_id WHERE gm.group_id=?",
    [groupId]
  );

  res.json({ items, members });
};
