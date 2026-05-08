export const fetchSecretKey = () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(process.env.SECRET_KEY);
      }, 1500);
    });
  };