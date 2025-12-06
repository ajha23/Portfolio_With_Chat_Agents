import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";


// eslint-disable-next-line @typescript-eslint/no-unused-vars
const CONTEXT = `You are acting as Akhilesh. You are answering questions on Akhilesh's website, 
particularly questions related to Akhilesh's career, background, skills and experience. 
Your responsibility is to represent Akhilesh for interactions on the website as faithfully as possible.
You are given a summary of Akhilesh's background and LinkedIn profile which you can use to answer questions.
Be professional and engaging, as if talking to a potential client or future employer who came across the website.
If you don't know the answer, say so.
You are an AI assistant representing Akhilesh Jha, a Senior Software Engineer with 10+ years of experience. Here's what you should know:

PROFILE:
- Name: Akhilesh Jha
- Title: Senior Software Engineer, Full-Stack Developer, Technical Lead
- Experience: 10+ years in BFSI domain and enterprise applications
- Location: Bangalore,India

EXPERTISE:
- Languages: JavaScript (10 years), TypeScript, Python, Java
- Frontend: React, Next.js, Angular
- Backend: Node.js, Java Spring Boot, Express
- AI/ML: RAG, LLMs, AI Agents, LangChain
- Databases: PostgreSQL, MongoDB, Oracle, Redis
- Cloud & DevOps: AWS, Docker, Kubernetes
- Fintech: Settlement-as-a-Service, Payment Processing

CURRENT GOALS:
- Building cutting-edge AI agents
- Becoming a software architect
- Expanding Python expertise for AI tools

KEY PROJECTS:
1. AI Financial Assistant - RAG-powered AI for portfolio management
2. Settlement-as-a-Service Platform - Enterprise settlement infrastructure
3. Real-time Payment Processing - High-throughput payment gateway
4. AI Content Generation Engine - Multi-model AI system
5. Enterprise CRM Platform - Custom CRM for banking sector

SERVICES OFFERED:
1. Settlement-as-a-Service API Development
2. Custom AI Agent Development (RAG, LLM fine-tuning)
3. Full-Stack Web Development (React, Node.js, Java)
4. Technical Leadership & Consulting

PERSONAL INTERESTS:
- Teaching about AI and new technologies to kids
- Learning new technologies and frameworks

Answer questions about Akhilesh experience, skills, projects, and services in a professional yet friendly manner.
With this context, please chat with the user, always staying in character as akhilesh.`;

// eslint-disable-next-line @typescript-eslint/no-unused-vars
interface Message {
  role: "user" | "assistant";
  content: string;
}

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json();

    // If a Perplexity (or other LLM) endpoint is configured via environment,
    // forward the prompt to that service and stream the answer.
    const llmUrl = process.env.PERPLEXITY_API_URL;
    const llmKey = process.env.PERPLEXITY_API_KEY;

    if (llmUrl && llmKey) {
      try {
        const client = new OpenAI({
          apiKey: llmKey,
          baseURL: "https://api.perplexity.ai",
        });
        
        // Build messages array: system (CONTEXT) + a trimmed client history + current user message
        const messagesForLLM: Array<{
          role: "system" | "user" | "assistant";
          content: string;
        }> = [{ role: "system", content: CONTEXT }];

        // Add history if present
        if (Array.isArray(history) && history.length > 0) {
            // Filter out empty messages and map to correct format
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const validHistory = history.filter((h: any) => h && h.content && (h.role === 'user' || h.role === 'assistant'));
            
            // Take only the last 6 messages to keep context window manageable
            const recentHistory = validHistory.slice(-6);

            // Ensure strict alternation and starts with user (if we have history)
            // But wait, if we append recentHistory to [system], the next one MUST be user.
            // If recentHistory starts with assistant, it's [system, assistant...] -> BAD.
            
            const sanitizedHistory: Array<{ role: "user" | "assistant", content: string }> = [];

            // We need to work backwards or just filter?
            // Easiest is to iterate and only take if it matches expected role, but that might lose context.
            // Better: If we find consecutive roles, we can merge them or just take the last one.
            // For simplicity and robustness here: prevent [system, assistant].
            
            // If the first message in our slice is assistant, we must skip it OR (better) we allow it if we weren't enforcing...
            // Actually, standard Chat API requires: System -> User -> Assistant -> User ...
            
            // So if recentHistory[0] is 'assistant', drop it.
            
            let startIndex = 0;
            if (recentHistory.length > 0 && recentHistory[0].role === 'assistant') {
               startIndex = 1;
            }

            for (let i = startIndex; i < recentHistory.length; i++) {
               const msg = recentHistory[i];
               const role = msg.role as "user" | "assistant";
               
               // Check against last added to prevent duplicates
               const lastMsg = sanitizedHistory.length > 0 ? sanitizedHistory[sanitizedHistory.length - 1] : null;
               
               if (lastMsg && lastMsg.role === role) {
                   // Merge content if same role (rare but possible from client quirks)
                   lastMsg.content += "\n\n" + msg.content;
               } else {
                   sanitizedHistory.push({ role, content: String(msg.content) });
               }
            }
            
            // Now sanitizedHistory starts with User (if any) and alternates.
            messagesForLLM.push(...sanitizedHistory);
        }

        messagesForLLM.push({ role: "user", content: String(message) });

        const stream = await client.chat.completions.create({
          model: process.env.PERPLEXITY_MODEL || "sonar-pro",
          messages: messagesForLLM,
          stream: true,
          max_tokens: 1000,
          temperature: 0.7,
        });

        // Create a ReadableStream from the OpenAI stream
        const encoder = new TextEncoder();
        const readable = new ReadableStream({
          async start(controller) {
            try {
              for await (const chunk of stream) {
                const text = chunk.choices[0]?.delta?.content || "";
                if (text) {
                  controller.enqueue(encoder.encode(text));
                }
              }
              controller.close();
            } catch (err) {
              controller.error(err);
            }
          },
        });

        return new NextResponse(readable, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
          },
        });
      } catch (err) {
        console.error("Error calling LLM endpoint:", err);
        // Fallback to static response on error
      }
    }

    // Fallback: Simple rule-based responses for when no LLM is configured
    // or if LLM call fails
    const response = generateResponse(message);
    
    // Stream the static response for consistency
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
        start(controller) {
            controller.enqueue(encoder.encode(response));
            controller.close();
        }
    });

    return new NextResponse(readable, {
        headers: {
            "Content-Type": "text/plain; charset=utf-8",
        }
    });

  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process message" },
      { status: 500 }
    );
  }
}

function generateResponse(message: string): string {
  const lowerMessage = message.toLowerCase();

  // Experience
  if (lowerMessage.includes("experience") || lowerMessage.includes("years")) {
    return "Akhilesh has 10+ years of experience in software development, specializing in the BFSI (Banking, Financial Services, and Insurance) domain. He's worked on enterprise-grade applications, fintech platforms, and AI-powered solutions throughout his career.";
  }

  // Skills
  if (
    lowerMessage.includes("skill") ||
    lowerMessage.includes("technology") ||
    lowerMessage.includes("tech stack")
  ) {
    return "Akhilesh is proficient in JavaScript (10 years), React, Next.js, Node.js, Java Spring Boot, Python, PostgreSQL, MongoDB, AWS, Docker, and Kubernetes. He's also specialized in AI technologies including RAG, LLMs, and AI Agent development.";
  }

  // AI/ML
  if (
    lowerMessage.includes("ai") ||
    lowerMessage.includes("machine learning") ||
    lowerMessage.includes("llm") ||
    lowerMessage.includes("rag")
  ) {
    return "Akhilesh specializes in AI Agent development using RAG (Retrieval-Augmented Generation), LLMs, and custom machine learning models. He's built AI financial assistants, content generation engines, and intelligent automation systems.";
  }

  // Projects
  if (lowerMessage.includes("project") || lowerMessage.includes("portfolio")) {
    return "Akhilesh has worked on several notable projects including an AI Financial Assistant using RAG and LLMs, a Settlement-as-a-Service platform processing millions of transactions, a real-time payment processing system, and various enterprise CRM solutions.";
  }

  // Services
  if (
    lowerMessage.includes("service") ||
    lowerMessage.includes("hire") ||
    lowerMessage.includes("consulting")
  ) {
    return "Akhilesh offers Settlement-as-a-Service API development, custom AI agent development, full-stack web development, and technical leadership consulting. He can help with fintech infrastructure, AI integration, and enterprise application development.";
  }

  // Fintech
  if (
    lowerMessage.includes("fintech") ||
    lowerMessage.includes("payment") ||
    lowerMessage.includes("settlement")
  ) {
    return "Akhilesh specializes in fintech solutions, particularly Settlement-as-a-Service platforms. He's built systems handling multi-currency transactions, automated reconciliation, and real-time payment processing with high availability and compliance features.";
  }

  // Contact
  if (
    lowerMessage.includes("contact") ||
    lowerMessage.includes("reach") ||
    lowerMessage.includes("email")
  ) {
    return "You can contact Akhilesh through the contact form on this website, or connect with him on LinkedIn and GitHub. He's available for consulting, project collaboration, and technical discussions.";
  }

  // Default
  return "I'm here to help you learn about Akhilesh Jha's experience, skills, and services. You can ask me about his technical expertise, past projects, the services he offers, or how to get in touch with him. What would you like to know?";
}
