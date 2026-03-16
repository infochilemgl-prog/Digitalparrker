
import { openai } from "@/lib/openai";

export async function POST(req){
  const { imageUrl, businessData } = await req.json();

  const response = await openai.responses.create({
    model:"gpt-4.1",
    input:[{
      role:"user",
      content:[
        {type:"input_text",text:`Analiza este negocio: ${JSON.stringify(businessData)}`},
        {type:"input_image",image_url:imageUrl}
      ]
    }]
  });

  return Response.json({result:response.output_text});
}
