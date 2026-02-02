const { GoogleGenerativeAI } = require("@google/generative-ai");

let genAI = null;
if (process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
}

const translateText = async (text, targetLanguage) => {
    if (!genAI || !text) return text;
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Translate the following text to ${targetLanguage}. Only return the translated text: "${text}"`;
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        console.error("Translation error:", error);
        return text; // Fallback to original
    }
};

module.exports = {
    translateText
};
