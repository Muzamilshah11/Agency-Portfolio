import os
from dotenv import load_dotenv
import chainlit as cl
from allAgent import triage_agent
from agents import Runner

# RUN COMMAND 
# $env:PYTHONUTF8=1
# chainlit run src/agentic_tutor/app.py -w

# Load environment variables
load_dotenv()
# API_KEY = os.getenv("GEMINI_API_KEY")
# MODEL_NAME = os.getenv("MODEL")
# MODEL_NAME = 'gemini/gemini-2.0-flash'


# Read your API key and model name
API_KEY = os.getenv("GEMINI_API_KEY")
MODEL = os.getenv("MODEL")

if not API_KEY or not MODEL:
    raise ValueError("Both GEMINI_API_KEY and MODEL must be set in your .env file")

if not API_KEY or not MODEL:
    raise ValueError("API_KEY and MODEL_NAME must be set in environment variables")

# Improved start function to include welcome message in chat_history for better context
@cl.on_chat_start
async def start():
    welcome_message = "👋 Welcome to Agentic School Tutors! I’m your virtual tutor assistant. Which subject can I help you with today?"
    initial_history = [{"role": "assistant", "content": welcome_message}]
    cl.user_session.set("chat_history", initial_history)
    await cl.Message(content=welcome_message).send()

@cl.on_message
async def main(message: cl.Message):
    thinking = cl.Message(content="🤔 Thinking...")
    await thinking.send()

    history = cl.user_session.get("chat_history") or []
    history.append({"role": "user", "content": message.content})

    result = await Runner.run(starting_agent=triage_agent, input=history)
    cl.user_session.set("chat_history", result.to_input_list())

    thinking.content = result.final_output
    await thinking.update()