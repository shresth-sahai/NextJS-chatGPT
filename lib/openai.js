import  { OpenAI } from "openai";
// Agent -> Agentic AI -> writing assistent"
const openai=new OpenAI({
    apiKey:"",
    dangerouslyAllowBrowser:false 
});

export async function generateText(prompt,model="gpt-3.5-turbo") {
    try{
        const completion =await openai.chat.completions.create({
            model:model,
            messages:[

               { role: "system",
                content: "You are a helpful writing assistent"}
                ,
                {
                    role:"user",
                    content:prompt
                },
            ],
            max_tokens:1000,
            temperature:0.7
        });
        return completion.choices[0].message.content.trim();
    }catch(error){
        console.error("OPENAI API Error",error);
        throw new Error("Failed to generate text");
    }
    
}

/*

CHAT GPT -> AGENT (AGENTIC AI ) -
Result  -> FINE TUNED RESULT 
API GPT -> generateText-> API MAPPING 
*/