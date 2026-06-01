const { getRedisPublisher } = require("../config/redis");

const BLACKLIST_PREFIX = "blacklist:token:";

const agregarTokenABlacklist = async (token, expiresInSeconds) => {
  const redis = getRedisPublisher();

  const key = `${BLACKLIST_PREFIX}${token}`;

  await redis.set(key, "revoked", "EX", expiresInSeconds);

  console.log("Token agregado a blacklist en Redis");
};

const tokenEstaEnBlacklist = async (token) => {
  const redis = getRedisPublisher();

  const key = `${BLACKLIST_PREFIX}${token}`;

  const resultado = await redis.get(key);

  return resultado === "revoked";
};

module.exports = {
  agregarTokenABlacklist,
  tokenEstaEnBlacklist
};