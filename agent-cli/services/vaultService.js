import { fetchSecretKey } from "../database/fakeDatabase.js";

export const validateSecretKey = async (userKey) => {
  const realSecret = await fetchSecretKey();

  return userKey === realSecret;
};