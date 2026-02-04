const { getDeviceInfo } = require("./src/deviceInfo");

console.log("🚀 Iniciando prueba del plugin...");

getDeviceInfo()
  .then(info => {
    console.log("✅ RESPUESTA:");
    console.log(info);
  })
  .catch(err => {
    console.error("❌ ERROR:");
    console.error(err);
  });

