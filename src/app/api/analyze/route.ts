import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { image, view, specialty } = await req.json();
        const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

        if (!apiKey) {
            return NextResponse.json({ error: "Gemini API Key missing on server" }, { status: 500 });
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

        // Configuration du prompt selon la spécialité
        let specialtyPrompt = "";
        switch (specialty) {
            case 'cardiologist':
                specialtyPrompt = "You are a Senior Cardiologist. Focus on heart structure, ventricles, and signs of cardiovascular pathology.";
                break;
            case 'dermatologist':
                specialtyPrompt = "You are a Senior Dermatologist. Focus on skin layers, pigmentation patterns, and lesion margins.";
                break;
            case 'ophthalmologist':
                specialtyPrompt = "You are a Senior Ophthalmologist. Focus on retinal integrity, optic nerve appearance, and ocular symmetry.";
                break;
            case 'dentist':
                specialtyPrompt = "You are a Senior Dentist. Focus on dental pulp, enamel density, and alveolar bone structure.";
                break;
            case 'sexologist':
                specialtyPrompt = "You are a Medical Expert in Sexology. Focus on pelvic anatomy, hormonal indicators (if visible), and reproductive system health.";
                break;
            default:
                specialtyPrompt = "You are a Senior Neuroradiologist. Focus on brain morphology, midline symmetry, and ventricular system.";
        }

        const prompt = `${specialtyPrompt} 
        Analyze this scan/image (${view} view). 
        Provide a clinical observation in 3 concise sentences. 
        No disclaimers. Use professional medical tone.`;

        const result = await model.generateContent([
            {
                inlineData: {
                    data: image,
                    mimeType: "image/jpeg"
                }
            },
            prompt,
        ]);

        const responseText = result.response.text();

        if (!responseText) {
            console.warn("Gemini returned empty text response");
            return NextResponse.json({ error: "Empty response from AI" }, { status: 500 });
        }

        return NextResponse.json({ report: responseText });

    } catch (error: any) {
        console.error("AI Proxy Error Details:", {
            message: error.message,
            stack: error.stack,
            errorObj: error
        });
        return NextResponse.json({
            error: "Failed to process image with AI",
            details: error.message
        }, { status: 500 });
    }
}
