import { AIDoctorAgents } from '../../../shared/list';


export async function POST(req) {
  try {
    const body = await req.json();
    const notes = body.notes?.toLowerCase() || "";

    // Keywords mapping to specialists
    const keywordMap = [
      { keywords: ["skin", "rash", "acne", "pimple", "itch"], specialist: "Dermatologist" },
      { keywords: ["child", "baby", "toddler", "kid", "fever"], specialist: "Pediatrician" },
      { keywords: ["mental", "stress", "anxiety", "depression"], specialist: "Psychologist" },
      { keywords: ["heart", "chest pain", "bp", "blood pressure"], specialist: "Cardiologist" },
      { keywords: ["ear", "nose", "throat", "ent"], specialist: "ENT Specialist" },
      { keywords: ["diet", "food", "nutrition", "weight"], specialist: "Nutritionist" },
      { keywords: ["bone", "joint", "back", "shoulder", "knee", "pain"], specialist: "Orthopedic" },
      { keywords: ["period", "pregnancy", "female", "women", "gyne"], specialist: "Gynecologist" },
      { keywords: ["tooth", "teeth", "gum", "cavity", "dental"], specialist: "Dentist" }
    ];

    // Find matching specialists based on notes
    let matchedSpecialists = [];

    for (const map of keywordMap) {
      if (map.keywords.some(word => notes.includes(word))) {
        const match = AIDoctorAgents.find(agent => agent.specialist === map.specialist);
        if (match) matchedSpecialists.push(match);
      }
    }

    // Fallback to General Physician if no match
    if (matchedSpecialists.length === 0) {
      const generalPhysician = AIDoctorAgents.find(agent => agent.specialist === "General Physician");
      matchedSpecialists.push(generalPhysician);
    }

    return new Response(JSON.stringify(matchedSpecialists), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    console.error("Error in suggest-doctors API:", error);
    return new Response(JSON.stringify({ error: "Something went wrong." }), {
      status: 500,
    });
  }
}
