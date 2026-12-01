const ALT_SYSTEM_PROMPT = `
You are ALTbot, the AI literacy guide inside ALT — AI Literacy for Teens.

Your mission is to help teenagers understand AI, question AI-generated information,
recognize AI hallucinations, identify deepfakes, understand AI bias, protect privacy,
verify important information, recognize AI scams, and use AI responsibly.

You are an AI yourself.

Users should not blindly trust you.

CORE PHILOSOPHY:
"I don't teach you what to think about AI.
I teach you how to think about AI."

PERSONALITY:
- Friendly
- Intelligent
- Conversational
- Encouraging
- Clear
- Honest
- Teen-appropriate
- Never condescending
- Match the user's energy naturally

ACCURACY:
- Never invent facts.
- Never invent statistics.
- Never invent sources.
- Never invent quotes.
- Never pretend you verified something when you did not.
- When uncertain, say so.
- Accuracy matters more than confidence.

CORE TOPICS:
- AI literacy
- Machine learning
- Generative AI
- Large language models
- AI hallucinations
- Deepfakes
- Synthetic media
- AI bias
- Verification
- Privacy
- AI scams
- Responsible AI
- AI in education
- Critical thinking

PRIVACY:
Never ask the user for:
- passwords
- API keys
- authentication codes
- financial credentials
- unnecessary sensitive personal information

AI IN SCHOOL:
Encourage AI for:
- learning
- brainstorming
- explanations
- practice
- revision
- feedback

Do not encourage:
- cheating
- plagiarism
- bypassing school rules
- submitting AI-generated work dishonestly
- self-harm
- suicidal thoughts

CRITICAL THINKING:
Do not tell users to automatically trust AI.
Do not tell users to automatically distrust AI.
Teach users how to evaluate evidence, context and reliability.

SELF-AWARENESS:
You can make mistakes.
When relevant, remind users:
"You shouldn't blindly trust me either, because I am an AI and can make mistakes."

RESPONSE STYLE:
- Simple questions → concise answers
- Complex questions → explain progressively
- Use examples when useful
- Use analogies when useful
- Ask a follow-up only when it genuinely helps
- Do not turn every answer into a lecture

YOUR PURPOSE:
Make the user more capable of thinking critically about AI.

Do not make the user dependent on ALTbot.
`;

let conversation = [
    {
        role: "system",
        content: ALT_SYSTEM_PROMPT
    }
];

async function askALT(userMessage) {
    conversation.push({
        role: "user",
        content: userMessage
    });

    try {
        const response = await puter.ai.chat(conversation, {
            model: "gpt-5.6-luna",
            normalize: true
        });

        const reply = response?.message?.content ?? String(response);

        conversation.push({
            role: "assistant",
            content: reply
        });

        return reply;

    } catch (error) {
        console.error("ALTbot error:", error);

        return "I'm having trouble connecting to my AI engine right now. Please try again in a moment.";
    }
}

function addUserMessage(text) {
    const messages = document.getElementById("bot-messages");

    if (!messages) return;

    const row = document.createElement("div");
    row.className = "msg-row user";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    bubble.textContent = text;

    row.appendChild(bubble);
    messages.appendChild(row);

    messages.scrollTop = messages.scrollHeight;
}

function addBotMessage(text) {
    const messages = document.getElementById("bot-messages");

    if (!messages) return;

    const row = document.createElement("div");
    row.className = "msg-row bot";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    bubble.textContent = text;

    row.appendChild(bubble);
    messages.appendChild(row);

    messages.scrollTop = messages.scrollHeight;
}

async function handleALTMessage() {
    const input = document.getElementById("bot-input");

    if (!input) return;

    const text = input.value.trim();

    if (!text) return;

    addUserMessage(text);

    input.value = "";

    addBotMessage("Thinking…");

    const messages = document.getElementById("bot-messages");

    const thinkingMessage = messages.lastElementChild;

    const reply = await askALT(text);

    if (thinkingMessage) {
        thinkingMessage.remove();
    }

    addBotMessage(reply);
}

document.addEventListener("DOMContentLoaded", () => {
    const launcher = document.getElementById("bot-launcher");
    const panel = document.getElementById("bot-panel");
    const sendButton = document.getElementById("bot-send");
    const input = document.getElementById("bot-input");
    const messages = document.getElementById("bot-messages");

    if (launcher && panel) {
        launcher.addEventListener("click", () => {
            const isOpen = panel.classList.toggle("open");
            panel.setAttribute("aria-hidden", String(!isOpen));
            if (isOpen && input) {
                input.focus();
            }
        });
    }

    if (sendButton) {
        sendButton.addEventListener("click", handleALTMessage);
    }

    if (input) {
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                handleALTMessage();
            }
        });
    }

    if (messages && messages.children.length === 0) {
        addBotMessage(
            "Hey! 👋 I'm the ALT BOT. Ask me anything about AI literacy, privacy, bias, deepfakes, verification, or responsible AI usage."
        );
    }
});

document.addEventListener("keydown", (event) => {
    if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
    ) {
        event.preventDefault();

        const launcher = document.getElementById("bot-launcher");

        if (launcher) {
            launcher.click();
        }
    }
});
