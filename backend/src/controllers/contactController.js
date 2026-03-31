const pool = require("../config/db");

exports.createContact = async (req, res) => {
  try {
    const { first_name, last_name, email, subject, message } = req.body;

    // Validation
    if (!first_name || !last_name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    await pool.query(
      `INSERT INTO contact_messages 
      (first_name, last_name, email, subject, message)
      VALUES (?, ?, ?, ?, ?)`,
      [first_name, last_name, email, subject, message]
    );

    return res.status(201).json({
      success: true,
      message: "Message submitted successfully"
    });

  } catch (error) {
    console.error("Contact Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
