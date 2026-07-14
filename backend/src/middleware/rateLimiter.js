import ratelimit from "../config/upstash.js";

const rateLimiter = async (req, res, next) => {
    try { //tutaj zazwyczaj dajemy userid, ale że tu nie mamy na razie to zwykły limit dajemy (ogólny dla wszystkich) / dla każdego powinno użyć się userid które na bazie ip sprawdza limit dla kazdego oddzielnie
        const {success} = await ratelimit.limit("my-limit-key")
        if (!success) {
            return res.status(429).json({message:"Too many requests, please try again later"})
        }
        next();
    } catch (error) {
        console.log("Rate limit error", erorr);
        next(error);
    }
};

export default rateLimiter;