function getDeviceInfo() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("📱 Ejecutando mock nativo...");
      resolve({
        brand: "Google",
        model: "Pixel 6",
        os: "Android",
        osVersion: "13"
      });
    }, 1000);
  });
}

module.exports = {
  getDeviceInfo
};

