# File: src/tutors/all_agents.py
# Defines 20 subject agents plus a triage router in one module

import asyncio, os
from dotenv import load_dotenv
from agents import Agent , set_tracing_disabled
from agents.extensions.models.litellm_model import LitellmModel


set_tracing_disabled(disabled=True)
load_dotenv()

MODEL = 'gemini/gemini-2.0-flash'
KEY = os.getenv("GEMINI_API_KEY")
if not KEY: 
    raise ValueError("GEMINI_API_KEY is not set")
# Subject Agents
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

urdu_agent = Agent(
    name="Urdu Tutor",
    instructions="Specialist in Urdu reading, writing, and comprehension.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

urdu_grammar_agent = Agent(
    name="Urdu Grammar Tutor",
    instructions="Expert in Urdu grammar rules, syntax, and correct usage.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

chemistry_agent = Agent(
    name="Chemistry Tutor",
    instructions="Helps with chemical concepts, reactions, equations, and lab theory.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

physics_agent = Agent(
    name="Physics Tutor",
    instructions="Expert in mechanics, electricity, magnetism, and physics problem solving.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

biology_agent = Agent(
    name="Biology Tutor",
    instructions="Specialist in biology topics: cell biology, ecology, human anatomy, and more.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

history_agent = Agent(
    name="History Tutor",
    instructions="Provides context and explanations for world history events, timelines, and analysis.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

geography_agent = Agent(
    name="Geography Tutor",
    instructions="Expert in physical and human geography: maps, climates, and spatial data.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

computer_science_agent = Agent(
    name="Computer Science Tutor",
    instructions="Helps with programming concepts, data structures, algorithms, and coding practice.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

islamiyat_agent = Agent(
    name="Islamiat Tutor",
    instructions="Specialist in Islamic studies, Quranic context, and religious history.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

economics_agent = Agent(
    name="Economics Tutor",
    instructions="Expert in microeconomics, macroeconomics, and basic economic theory.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

sociology_agent = Agent(
    name="Sociology Tutor",
    instructions="Provides insights on social structures, cultures, and societal theories.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

art_agent = Agent(
    name="Art Tutor",
    instructions="Guides on art history, techniques, and creative exercises.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

psychology_agent = Agent(
    name="Psychology Tutor",
    instructions="Expert in psychological concepts, human behavior, mental processes, and research methods.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

physical_education_agent = Agent(
    name="Physical Education Tutor",
    instructions="Provides training tips, exercise routines, and health education.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

general_science_agent = Agent(
    name="General Science Tutor",
    instructions="Covers basics of physics, chemistry, and biology for general science queries.",
    model=LitellmModel(model=MODEL, api_key=KEY),
)

# Triage Agent
triage_agent = Agent(
    name="Triage Tutor",
    instructions=(
        "Greet the student and route their question to the correct subject tutor. "
        "If the topic is unclear, offer a general study tip with related emojis. if andyone ask who are you the answer is Agentic School Tutors and about the creater the respond is Muzamil Shah Agenic Expert"
    ),
    model=LitellmModel(model=MODEL, api_key=KEY),
    tools=[
        english_agent.as_tool("english", "Literature & writing"),
        english_grammar_agent.as_tool("eng_grammar", "Grammar rules"),
        english_conversation_agent.as_tool("eng_conv", "Speaking practice"),
        math_agent.as_tool("math", "Mathematics"),
        urdu_agent.as_tool("urdu", "اردو"),
        urdu_grammar_agent.as_tool("urdu_grammar", "Urdu grammar"),
        chemistry_agent.as_tool("chemistry", "Chemistry"),
        physics_agent.as_tool("physics", "Physics"),
        biology_agent.as_tool("biology", "Biology"),
        history_agent.as_tool("history", "History"),
        geography_agent.as_tool("geography", "Geography"),
        computer_science_agent.as_tool("cs", "Computer Science"),
        islamiyat_agent.as_tool("islamiyat", "Islamiat"),
        economics_agent.as_tool("economics", "Economics"),
        sociology_agent.as_tool("sociology", "Sociology"),
        art_agent.as_tool("art", "Art"),
        psychology_agent.as_tool("psych", "Psychology"),
        physical_education_agent.as_tool("pe", "Physical Education"),
        general_science_agent.as_tool("gen_science", "General Science"),
    ]
)