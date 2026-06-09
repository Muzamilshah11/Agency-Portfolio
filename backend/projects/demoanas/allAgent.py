

import asyncio, os
from dotenv import load_dotenv
from agents import Agent , set_tracing_disabled
from agents.extensions.models.litellm_model import LitellmModel



set_tracing_disabled(disabled=True)
load_dotenv()

# Read your API key and model name
KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("MODEL")

if not KEY or not MODEL:
    raise ValueError("Both GEMINI_API_KEY and MODEL must be set in your .env file")



english_agent = Agent(
    name="English Tutor",
    instructions="Expert in English literature, comprehension, and writing.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

english_grammar_agent = Agent(
    name="English Grammar Tutor",
    instructions="Specialist in English grammar rules, sentence structure, and usage.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

english_conversation_agent = Agent(
    name="English Conversation Tutor",
    instructions="Helps practice English speaking, dialogues, and pronunciation exercises.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

math_agent = Agent(
    name="Math Tutor",
    instructions="Expert in arithmetic, algebra, geometry, and problem-solving with step-by-step explanations.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)



# Triage Agent
triage_agent = Agent(
    name="Triage Tutor",
    instructions=(
        "Greet the student and route their question to the correct subject tutor. "
        "If the topic is unclear, then responde please give clear query and responde i'm Spacalized Agent of English and must reply with unique emojis too."
        " if anyone ask who are you the answer is Agentic School Tutors and about the creater the respond is Muzamil Shah Agenic Expert"
    ),
    model=LitellmModel(model=MODEL, api_key=KEY),

    tools=[
        english_agent.as_tool("english", "Literature & writing"),
        english_grammar_agent.as_tool("eng_grammar", "Grammar rules"),
        english_conversation_agent.as_tool("eng_conv", "Speaking practice"),
        math_agent.as_tool("math", "Mathematics"),
    ]
)