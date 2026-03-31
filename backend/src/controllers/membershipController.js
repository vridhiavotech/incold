const pool = require("../config/db");

exports.createMembership = async (req, res) => {
  try {
    const {
      membership_type,
      member_category,
      membership_no,
      name,
      designation,
      organization,
      address,
      city,
      state,
      pin,
      telephone,
      email,
      fax,
      web,
      status,
      other,
      representative1,
      representative2,
      experience,
      gst
    } = req.body;

    if (!membership_type || !name || !address || !city || !email || !status) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing"
      });
    }

    await pool.query(
      `INSERT INTO memberships
      (membership_type, member_category, membership_no, name, designation, organization,
      address, city, state, pin, telephone, email, fax, web,
      status, other, representative1, representative2, experience, gst)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        membership_type,
        member_category,
        membership_no,
        name,
        designation,
        organization,
        address,
        city,
        state,
        pin,
        telephone,
        email,
        fax,
        web,
        status,
        other,
        representative1 || null,
        representative2 || null,
        experience,
        gst
      ]
    );

    res.status(201).json({
      success: true,
      message: "Membership submitted successfully"
    });

  } catch (error) {
    console.error("Membership Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};
