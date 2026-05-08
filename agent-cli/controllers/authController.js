import { validateSecretKey } from "../services/vaultService.js";

export const accessVault = async (req, res) => {
  try {
    const { secretKey } = req.body;

    const isValid = await validateSecretKey(secretKey);

    if (isValid) {
      return res.status(200).json({
        success: true,
        message: "Access Granted Agent."
      });
    }

    return res.status(401).json({
      success: false,
      message: "Access Denied."
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};